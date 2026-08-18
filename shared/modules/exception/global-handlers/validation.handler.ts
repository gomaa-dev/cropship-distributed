// --- VALIDATION HANDLER ---

import { BadRequestException, HttpStatus, Injectable } from '@nestjs/common';
import {
  BaseExceptionHandler,
  TransformedHttpException,
} from '../types/interfaces';

@Injectable()
export class ValidationExceptionHandler implements BaseExceptionHandler {
  readonly priority = 8;

  canHandle(error: Error): boolean {
    return (
      error.name === 'ValidationError' ||
      error.constructor.name === 'I18nValidationException' ||
      error instanceof BadRequestException
    );
  }

  handle(error: unknown): TransformedHttpException | null {
    if (
      error instanceof Error &&
      (error.name === 'ValidationError' || error.constructor.name === 'I18nValidationException')
    ) {
      const errors = this.extractValidationErrors(error);

      return new TransformedHttpException(
        {
          message: 'Validation failed',
          errors,
        },
        HttpStatus.BAD_REQUEST,
        error,
        'VALIDATION_ERROR',
      );
    }

    return null;
  }

  private extractValidationErrors(error: unknown): Record<string, string[]> {
    const errors: Record<string, string[]> = {};

    if (typeof error === 'object' && error !== null && 'errors' in error) {
      const validationErrors = (error as { errors: unknown }).errors;

      if (Array.isArray(validationErrors)) {
        validationErrors.forEach((err: unknown) => {
          if (typeof err === 'object' && err !== null) {
            const e = err as Record<string, unknown>;
            const field = typeof e['property'] === 'string' ? e['property'] : 'unknown';

            if (!errors[field]) {
              errors[field] = [];
            }

            const constraints = e['constraints'];
            if (typeof constraints === 'object' && constraints !== null) {
              errors[field].push(...Object.values(constraints).map(String));
            }
          }
        });
      }
    }

    return errors;
  }
}
