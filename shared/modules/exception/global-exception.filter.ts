import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  Logger,
  OnModuleInit
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DiscoveryService } from '@nestjs/core';
import { ExceptionParser } from '@shared/common/utils/pagination/utils/exception-parser.util';
import { ErrorMetricsService } from '@shared/modules/metrics/error-metrics.service';
import { Request as ExpressRequest, Response } from 'express';
import { I18nService, I18nValidationException } from 'nestjs-i18n';
import { DomainExceptionHandler } from '@shared/domain/base/domain-exception-handler.base';
import { DomainException } from '@shared/domain/base/domain-exception.base';
import { CircuitBreakerService } from '../monitoring/services/circut-breaker.service';
import { CorrelationIdService } from '../monitoring/services/correlation.service';
import { EXCEPTION_HANDLER_METADATA } from './decorators/exception-handler.decorator';
import { ErrorCategory } from './types/error-category.enum';
import { ProblemDetails, TransformedHttpException } from './types/interfaces';



@Catch()
@Injectable()
export class GlobalExceptionFilter implements ExceptionFilter, OnModuleInit {
  private handlers: DomainExceptionHandler[] = [];
  private readonly isDevelopment: boolean;
  private readonly apiBaseUrl: string;
  private handlersInitialized = false;
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly metricsService: ErrorMetricsService,
    private readonly correlationIdService: CorrelationIdService,
    private readonly circuitBreakerService: CircuitBreakerService,
    private readonly discoveryService: DiscoveryService,
    private readonly i18n: I18nService,
    @Inject('EXCEPTION_HANDLERS')
    fallbackHandlers: DomainExceptionHandler[],
  ) {
    this.handlers = [...fallbackHandlers];
    this.isDevelopment = configService.get('NODE_ENV') === 'development';
    this.apiBaseUrl = configService.get('API_BASE_URL') || 'https://api.example.com';
  }

  async onModuleInit() {
    await this.initializeHandlers();
  }

  private async initializeHandlers(): Promise<void> {
    if (this.handlersInitialized) return;

    try {
      const providers = this.discoveryService.getProviders();
      const discoveredHandlers: DomainExceptionHandler[] = [];

      for (const wrapper of providers) {
        const { instance, metatype } = wrapper;
        if (!instance || !metatype) continue;

        const isExceptionHandler = Reflect.getMetadata(EXCEPTION_HANDLER_METADATA, metatype);
        if (isExceptionHandler && this.isExceptionHandler(instance)) {
          discoveredHandlers.push(instance);
        }
      }

      const allHandlers = [...this.handlers];
      for (const handler of discoveredHandlers) {
        if (!allHandlers.some((h) => h.constructor.name === handler.constructor.name)) {
          allHandlers.push(handler);
        }
      }

      this.handlers = allHandlers.sort((a, b) => a.priority - b.priority);
      this.handlersInitialized = true;
    } catch (error) {
      this.logger.error(
        {
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Failed to discover exception handlers',
      );
      this.handlersInitialized = true;
    }
  }

  private isExceptionHandler(obj: any): obj is DomainExceptionHandler {
    return obj && typeof obj.canHandle === 'function' && typeof obj.handle === 'function';
  }

  async catch(exception: unknown, host: ArgumentsHost): Promise<void> {
    if (!this.handlersInitialized) await this.initializeHandlers();

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<ExpressRequest>();

    const lang = request.headers['accept-language']?.split(',')[0]?.split('-')[0] ?? 'en';
    const traceId = this.correlationIdService.extract(request);
    const clientIp = this.getClientIp(request);

    if (await this.circuitBreakerService.isOpen()) {
      return this.sendResponse(response, this.buildCircuitBreakerResponse(traceId, request.url, lang));
    }

    if (await this.metricsService.isIPRateLimited(clientIp)) {
      return this.sendResponse(response, this.buildRateLimitResponse(traceId, request.url, lang));
    }

    let transformedException: TransformedHttpException | null = null;

    // First, check if it's a DomainException to handle translation immediately
    if (exception instanceof DomainException) {
      const translatedMessage = this.i18n.translate((exception as DomainException).i18nKey, {
        lang,
        args: (exception as DomainException).metadata,
      });
      
      // We still run it through handlers to get the correct HttpStatus and ErrorCode
      for (const handler of this.handlers) {
        if (handler.canHandle(exception)) {
          transformedException = handler.handle(exception);
          if (transformedException) {
            // Override the message with the translated one
            transformedException = new TransformedHttpException(
              translatedMessage as string,
              transformedException.getStatus(),
              exception,
              transformedException.errorCode,
            );
            break;
          }
        }
      }
    } else {
      for (const handler of this.handlers) {
        try {
          if (handler.canHandle(exception)) {
            transformedException = handler.handle(exception);
            if (transformedException) break;
          }
        } catch (e) {
          this.logger.warn({ msg: 'Handler failed', handler: handler.constructor.name });
        }
      }
    }

    if (!transformedException && exception instanceof HttpException) {
      transformedException = new TransformedHttpException(
        exception.getResponse(),
        exception.getStatus(),
        exception,
      );
    }

    const finalStatus = transformedException?.getStatus() ?? HttpStatus.INTERNAL_SERVER_ERROR;
    const category = this.categorizeError(finalStatus, transformedException);

    await this.metricsService.recordError(ExceptionParser.parse(exception).name, finalStatus, category, clientIp);
    if (finalStatus >= 500) await this.circuitBreakerService.recordFailure();
    else await this.circuitBreakerService.recordSuccess();

    this.logException(exception, transformedException, finalStatus, request, traceId, category);

    const problemDetails = this.buildProblemDetails(
      transformedException,
      finalStatus,
      request.url,
      traceId,
      exception,
      category,
      lang,
    );

    this.sendResponse(response, problemDetails);
  }

  private logException(
    exception: unknown,
    transformedException: TransformedHttpException | null,
    statusCode: number,
    request: ExpressRequest,
    traceId: string,
    category: ErrorCategory,
  ): void {
    const { message, stack } = ExceptionParser.parse(exception);
    const metadata = exception instanceof DomainException ? (exception as DomainException).metadata : {};

    const logPayload = {
      traceId,
      category,
      statusCode,
      exceptionName: ExceptionParser.parse(exception).name,
      internalMessage: message,
      metadata,
      validationErrors: (statusCode === 400 || statusCode === 422) 
        ? this.extractValidationErrors(exception) 
        : undefined,
      stack: this.isDevelopment || statusCode >= 500 ? stack : undefined,
      userFacingMessage: transformedException?.message,
    };

    if (statusCode >= 500) this.logger.error({ ...logPayload, msg: 'Server error' });
    else this.logger.warn({ ...logPayload, msg: 'Client error' });
  }

  private extractValidationErrors(exception: unknown): any {
    if (exception instanceof I18nValidationException) {
      return exception.errors;
    }
    if (exception instanceof HttpException) {
      return exception.getResponse();
    }
    return undefined;
  }

  private buildProblemDetails(
    transformed: TransformedHttpException | null,
    status: number,
    path: string,
    traceId: string,
    exception: unknown,
    category: ErrorCategory,
    lang: string,
  ): ProblemDetails {
    const messageKey = this.getMessageKey(status);
    const title = this.i18n.translate(`errors.${messageKey}`, { lang });

    const base = {
      type: `${this.apiBaseUrl}/errors/${this.getErrorType(status)}`,
      title,
      status,
      instance: path,
      traceId,
      timestamp: new Date().toISOString(),
      category,
    };

    if (!transformed) {
      return { ...base, detail: title };
    }

    const response = transformed.getResponse();
    return {
      ...base,
      detail: this.extractDetail(response, title),
      ...(transformed.errorCode && { errorCode: transformed.errorCode }),
      ...this.extractAdditionalFields(response),
    };
  }

  private getMessageKey(status: number): string {
    const keys: Record<number, string> = {
      404: 'not_found',
      401: 'unauthorized',
      403: 'forbidden',
      409: 'conflict',
      400: 'bad_request',
      422: 'validation_error',
    };
    return keys[status] || 'internal_server_error';
  }

  private categorizeError(status: number, transformed: TransformedHttpException | null): ErrorCategory {
    if ([408, 429, 503, 504].includes(status)) return ErrorCategory.TRANSIENT;
    return status >= 500 ? ErrorCategory.SERVER_ERROR : ErrorCategory.CLIENT_ERROR;
  }

  private extractDetail(response: any, fallback: string): string | string[] {
    if (typeof response === 'string') return response;
    if (response?.message) return response.message;
    return fallback;
  }

  private extractAdditionalFields(response: any): Record<string, any> {
    if (typeof response !== 'object' || response === null) return {};
    const standard = new Set(['statusCode', 'message', 'error', 'status', 'title', 'detail', 'type', 'instance', 'traceId', 'timestamp', 'category']);
    const extra: Record<string, any> = {};
    for (const [k, v] of Object.entries(response)) {
      if (!standard.has(k)) extra[k] = v;
    }
    return extra;
  }

  private buildCircuitBreakerResponse(traceId: string, path: string, lang: string): ProblemDetails {
    const title = this.i18n.translate('errors.service_unavailable', { lang });
    return {
      type: `${this.apiBaseUrl}/errors/service-unavailable`,
      title,
      status: HttpStatus.SERVICE_UNAVAILABLE,
      detail: this.i18n.translate('errors.service_unavailable_detail', { lang }),
      instance: path,
      traceId,
      timestamp: new Date().toISOString(),
      category: ErrorCategory.TRANSIENT,
      errorCode: 'CIRCUIT_BREAKER_OPEN',
    };
  }

  private buildRateLimitResponse(traceId: string, path: string, lang: string): ProblemDetails {
    const title = this.i18n.translate('errors.too_many_requests', { lang });
    return {
      type: `${this.apiBaseUrl}/errors/too-many-requests`,
      title,
      status: HttpStatus.TOO_MANY_REQUESTS,
      detail: this.i18n.translate('errors.too_many_requests_detail', { lang }),
      instance: path,
      traceId,
      timestamp: new Date().toISOString(),
      category: ErrorCategory.TRANSIENT,
      errorCode: 'ERROR_RATE_LIMIT_EXCEEDED',
    };
  }

  private sendResponse(response: Response, problemDetails: ProblemDetails): void {
    if (response.headersSent) {
      this.logger.warn({
        msg: 'Response headers already sent, skipping global filter response',
        traceId: problemDetails.traceId,
        path: problemDetails.instance,
      });
      return;
    }
    response
      .status(problemDetails.status)
      .header('X-Trace-Id', problemDetails.traceId)
      .header('Content-Type', 'application/problem+json')
      .json(problemDetails);
  }

  private getClientIp(request: ExpressRequest): string {
    return (request.headers['x-forwarded-for'] as string)?.split(',')[0] || request.ip || 'unknown';
  }

  private getErrorType(status: number): string {
    const types: Record<number, string> = { 400: 'bad-request', 401: 'unauthorized', 403: 'forbidden', 404: 'not-found', 409: 'conflict', 422: 'unprocessable-entity', 429: 'too-many-requests', 500: 'internal-server-error' };
    return types[status] || 'unknown-error';
  }
}

