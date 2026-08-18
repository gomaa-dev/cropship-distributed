// --- HTTP EXCEPTION HANDLER (Fallback for NestJS HttpExceptions) ---

import { HttpException, Injectable } from '@nestjs/common';
import {
  BaseExceptionHandler,
  TransformedHttpException,
} from '../types/interfaces';

@Injectable()
export class NestHttpExceptionHandler implements BaseExceptionHandler {
  readonly priority = 100; // Lowest priority - catches NestJS HttpExceptions

  canHandle(error: Error): boolean {
    return error instanceof HttpException;
  }

  handle(error: Error): TransformedHttpException | null {
    if (error instanceof HttpException) {
      return new TransformedHttpException(
        error.getResponse(),
        error.getStatus(),
        error,
      );
    }

    return null;
  }
}
