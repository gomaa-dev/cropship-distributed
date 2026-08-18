// --- TIMEOUT HANDLER ---

import { HttpStatus, Injectable } from '@nestjs/common';
import { ErrorCategory } from '../types/error-category.enum';
import {
  BaseExceptionHandler,
  TransformedHttpException,
} from '../types/interfaces';

@Injectable()
export class TimeoutExceptionHandler implements BaseExceptionHandler {
  readonly priority = 15;

  canHandle(error: Error): boolean {
    return error.name === 'TimeoutError' || error.message.includes('timeout');
  }

  handle(error: Error): TransformedHttpException | null {
    if (this.canHandle(error)) {
      return new TransformedHttpException(
        {
          message: 'Request timed out',
          category: ErrorCategory.TRANSIENT,
        },
        HttpStatus.REQUEST_TIMEOUT,
        error,
        'REQUEST_TIMEOUT',
      );
    }

    return null;
  }
}
