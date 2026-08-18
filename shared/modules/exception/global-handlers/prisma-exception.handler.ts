import { HttpStatus, Injectable } from '@nestjs/common';
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
} from '@prisma/client/runtime/client';
import { PrismaError } from 'prisma-error-enum';

import { BaseExceptionHandler, TransformedHttpException } from '../types/interfaces';

// --- PRISMA HANDLER ---

@Injectable()
export class PrismaExceptionHandler implements BaseExceptionHandler {
  readonly priority = 20;

  private readonly entityExceptionMap: Record<string, any> = {
    // Example: user: UserAlreadyExistsException,
  };

  canHandle(error: Error): boolean {
    return (
      error instanceof PrismaClientKnownRequestError ||
      error instanceof PrismaClientUnknownRequestError ||
      error instanceof PrismaClientInitializationError ||
      error instanceof PrismaClientRustPanicError
    );
  }

  handle(error: Error): TransformedHttpException | null {
    if (error instanceof PrismaClientKnownRequestError) {
      return this.handleKnownError(error);
    }

    if (error instanceof PrismaClientInitializationError) {
      return new TransformedHttpException(
        'Database connection failed',
        HttpStatus.SERVICE_UNAVAILABLE,
        error,
        'DATABASE_CONNECTION_ERROR',
      );
    }

    if (error instanceof PrismaClientRustPanicError) {
      return new TransformedHttpException(
        'Database error occurred',
        HttpStatus.SERVICE_UNAVAILABLE,
        error,
        'DATABASE_PANIC',
      );
    }

    if (error instanceof PrismaClientUnknownRequestError) {
      return new TransformedHttpException(
        'Invalid database operation',
        HttpStatus.BAD_REQUEST,
        error,
        'INVALID_DATABASE_OPERATION',
      );
    }

    return null;
  }

  private handleKnownError(error: PrismaClientKnownRequestError): TransformedHttpException | null {
    const entity = this.extractEntity(error);
    const field = this.extractConstraintField(error);

    switch (error.code) {
      case PrismaError.UniqueConstraintViolation: {
        const ExceptionClass = this.entityExceptionMap[entity];
        if (ExceptionClass) {
          return new ExceptionClass();
        }

        return new TransformedHttpException(
          field ? `${entity} with this ${field} already exists` : `${entity} already exists`,
          HttpStatus.CONFLICT,
          error,
          'UNIQUE_CONSTRAINT_VIOLATION',
          field || undefined,
        );
      }

      case PrismaError.RecordsNotFound: {
        // P2025: Record to update not found.
        const message = error.message;
        const isUpdate = message.includes('.update(');
        const hasVersion = message.includes('version') || message.includes('id_version');

        // Professionals look for the 'version' column in the error metadata
        // or the constraint name to distinguish 404 from 409.

        if (isUpdate && hasVersion) {
          return new TransformedHttpException(
            `${entity} was modified by another request`,
            HttpStatus.CONFLICT,
            error,
            'OPTIMISTIC_LOCK_FAILURE',
          );
        }

        return new TransformedHttpException(
          `${entity} not found`,
          HttpStatus.NOT_FOUND,
          error,
          'RECORD_NOT_FOUND',
        );
      }

      case PrismaError.ForeignConstraintViolation:
        return new TransformedHttpException(
          `Cannot delete ${entity}: referenced by other records`,
          HttpStatus.CONFLICT,
          error,
          'FOREIGN_KEY_VIOLATION',
        );

      case PrismaError.InvalidValue:
        return new TransformedHttpException(
          `Invalid ${entity} data provided`,
          HttpStatus.BAD_REQUEST,
          error,
          'INVALID_FIELD_VALUE',
          field || undefined,
        );

      case PrismaError.MissingRequiredValue:
        return new TransformedHttpException(
          `Required ${entity} field is missing`,
          HttpStatus.BAD_REQUEST,
          error,
          'MISSING_REQUIRED_FIELD',
          field || undefined,
        );

      case PrismaError.ValueTooLongForColumnType:
        return new TransformedHttpException(
          'Data exceeds maximum allowed size',
          HttpStatus.BAD_REQUEST,
          error,
          'RECORD_TOO_LARGE',
        );

      default:
        return null;
    }
  }

  private extractEntity(error: PrismaClientKnownRequestError): string {
    if (error.meta?.modelName && typeof error.meta.modelName === 'string') {
      return error.meta.modelName.toLowerCase();
    }

    if (error.meta?.model_name && typeof error.meta.model_name === 'string') {
      return error.meta.model_name.toLowerCase();
    }

    const patterns = [/Invalid `prisma\.(\w+)\./i, /model `(\w+)`/i, /table `(\w+)`/i];

    for (const pattern of patterns) {
      const match = error.message.match(pattern);
      if (match) return match[1].toLowerCase();
    }

    return 'resource';
  }

  private extractConstraintField(error: PrismaClientKnownRequestError): string | null {
    if (error.meta?.target && Array.isArray(error.meta.target)) {
      return error.meta.target[0] as string;
    }
    return null;
  }
}
