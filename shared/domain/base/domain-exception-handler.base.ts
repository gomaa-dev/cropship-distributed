import { HttpStatus } from '@nestjs/common';
import { TransformedHttpException } from '@shared/modules/exception/types/interfaces';

import { ExceptionParser } from '@shared/common/utils/pagination/utils/exception-parser.util';

export abstract class DomainExceptionHandler<T extends Error = Error> {
  abstract readonly priority: number;

  protected abstract readonly exceptionMap: Map<
    new (...args: any[]) => T,
    { status: HttpStatus; code: string }
  >;

  /**
   * Refined to accept 'unknown' to match the catch block's reality
   */
  canHandle(error: unknown): boolean {
    if (!error || typeof error !== 'object') return false;

    // Check if the constructor of the error exists in our map
    return this.exceptionMap.has(error.constructor as any);
  }

  /**
   * Refined to safely extract data from 'unknown'
   */
  handle(error: unknown): TransformedHttpException | null {
    const config = this.exceptionMap.get(error?.constructor as any);

    if (!config) return null;

    // Use our safe parser to get the message from the 'unknown' error
    const { message } = ExceptionParser.parse(error);

    // Note: We pass the 'error' as the third argument to maintain the original exception reference
    return new TransformedHttpException(message, config.status, error, config.code);
  }
}

