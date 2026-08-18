// ============================================================================
// CORRELATION ID SERVICE
// ============================================================================

import { Injectable } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class CorrelationIdService {
  private readonly HEADER_NAMES = [
    'x-correlation-id',
    'x-request-id',
    'x-trace-id',
  ];

  extract(request: Request): string {
    for (const header of this.HEADER_NAMES) {
      const value = request.headers[header];
      if (value && typeof value === 'string') {
        return value;
      }
    }
    return this.generate();
  }

  generate(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
