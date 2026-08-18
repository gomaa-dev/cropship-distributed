import { HttpException, HttpStatus } from '@nestjs/common';

export interface BaseExceptionHandler {
  readonly priority: number;

  canHandle(error: Error): boolean;

  handle(error: Error): TransformedHttpException | null;
}

/**
 * RFC 7807 Problem Details standard
 * @see https://tools.ietf.org/html/rfc7807
 */
export interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  detail: string | string[]; // Allow array for validation errors
  instance: string;
  traceId: string;
  timestamp: string;
  errorCode?: string;
  field?: string;
  category?: string;
  [key: string]: any;
}

/**
 * Extended HttpException that preserves original error context
 */
export class TransformedHttpException extends HttpException {
  constructor(
    response: string | Record<string, any>,
    status: number,
    public readonly originalError?: unknown,
    public readonly errorCode?: string,
    public readonly field?: string,
  ) {
    super(response, status);
  }
}

/**
 * Base exception class for user input errors
 */
export class UserInputException extends HttpException {
  constructor(message: string, status: HttpStatus) {
    super(message, status);
  }
}
