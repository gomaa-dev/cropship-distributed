import { ArgumentsHost, HttpStatus, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DiscoveryService } from '@nestjs/core';
import { Test, TestingModule } from '@nestjs/testing';
import { Request, Response } from 'express';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { ErrorMetricsService } from '@shared/modules/metrics/error-metrics.service';
import { CircuitBreakerService } from '../../../monitoring/services/circut-breaker.service';
import { CorrelationIdService } from '../../../monitoring/services/correlation.service';
import { GlobalExceptionFilter } from '../../global-exception.filter';
import { ErrorCategory } from '../../types/error-category.enum';

describe('GlobalExceptionFilter', () => {
  let filter: GlobalExceptionFilter;
  let i18nService: I18nService;
  let configService: ConfigService;
  let metricsService: ErrorMetricsService;
  let correlationIdService: CorrelationIdService;
  let circuitBreakerService: CircuitBreakerService;
  let discoveryService: DiscoveryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GlobalExceptionFilter,
        {
          provide: I18nService,
          useValue: {
            translate: jest.fn().mockImplementation((key) => {
              if (key === 'errors.not_found') return 'Item not found';
              return key;
            }),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn().mockReturnValue('development'),
          },
        },
        {
          provide: ErrorMetricsService,
          useValue: {
            recordError: jest.fn(),
            isIPRateLimited: jest.fn().mockResolvedValue(false),
          },
        },
        {
          provide: CorrelationIdService,
          useValue: {
            extract: jest.fn().mockReturnValue('trace-id'),
          },
        },
        {
          provide: CircuitBreakerService,
          useValue: {
            isOpen: jest.fn().mockResolvedValue(false),
            recordSuccess: jest.fn(),
            recordFailure: jest.fn(),
          },
        },
        {
          provide: DiscoveryService,
          useValue: {
            getProviders: jest.fn().mockReturnValue([]),
          },
        },
        {
          provide: 'EXCEPTION_HANDLERS',
          useValue: [],
        },
      ],
    }).compile();

    filter = module.get<GlobalExceptionFilter>(GlobalExceptionFilter);
    i18nService = module.get<I18nService>(I18nService);
  });

  it('should translate error messages using I18nService', async () => {
    const mockResponse = {
      status: jest.fn().mockReturnThis(),
      header: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    } as unknown as Response;

    const mockRequest = {
      url: '/test',
      headers: {},
      ip: '127.0.0.1',
    } as unknown as Request;

    const mockArgumentsHost = {
      switchToHttp: () => ({
        getResponse: () => mockResponse,
        getRequest: () => mockRequest,
      }),
    } as unknown as ArgumentsHost;

    // Mock I18nContext.current()
    jest.spyOn(I18nContext, 'current').mockReturnValue({
      lang: 'en',
    } as any);

    const exception = new NotFoundException('Original Message');

    await filter.catch(exception, mockArgumentsHost);

    expect(i18nService.translate).toHaveBeenCalledWith('errors.not_found', expect.any(Object));
    expect(mockResponse.json).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Item not found',
        status: HttpStatus.NOT_FOUND,
      }),
    );
  });
});
