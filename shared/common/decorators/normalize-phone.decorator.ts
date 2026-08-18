import { applyDecorators, BadRequestException } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, ValidationOptions } from 'class-validator';
import { normalizePhoneNumber } from '../utils/phone.utils';

/**
 * Single, unified decorator for phone numbers across the application.
 *
 * Capabilities:
 * 1. Ensures value is a string.
 * 2. Normalizes phone numbers to standard E.164 format (+20... for Egypt, or valid international formats).
 * 3. Supports test numbers (e.g. +1555...) in non-production/testing environments.
 * 4. Throws a clean HTTP 400 Bad Request if format is invalid.
 */
export function NormalizePhone(validationOptions?: ValidationOptions) {
  return applyDecorators(
    IsString({ message: validationOptions?.message ?? 'Phone number must be a string' }),
    Transform(({ value }): string | undefined => {
      if (value === undefined || value === null || value === '') return value;
      if (typeof value !== 'string') return value;

      try {
        return normalizePhoneNumber(value);
      } catch (error) {
        throw new BadRequestException(
          error instanceof Error ? error.message : String(error),
        );
      }
    }),
  );
}
