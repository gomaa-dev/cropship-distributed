// ============================================================================
// EXCEPTION MODULE (Exception Handling Layer)
// ============================================================================

import { Module } from '@nestjs/common';
import { APP_FILTER, DiscoveryModule } from '@nestjs/core';
// Removed UserExceptionHandler import to avoid circular dependency
import { MonitoringModule } from '../monitoring/monitoring.module';
import { GlobalExceptionFilter } from './global-exception.filter';
import { JwtExceptionHandler } from './global-handlers/jwt-exception.handler';
import { NestHttpExceptionHandler } from './global-handlers/nest-http-exception.handler';
import { PrismaExceptionHandler } from './global-handlers/prisma-exception.handler';
import { TimeoutExceptionHandler } from './global-handlers/timeout.handler';
import { ValidationExceptionHandler } from './global-handlers/validation.handler';

@Module({
  imports: [MonitoringModule, DiscoveryModule], // Import monitoring services
  providers: [
    // Exception handlers
    // UserExceptionHandler, // Moved to UserModule to avoid circular dependency
    PrismaExceptionHandler,
    JwtExceptionHandler,
    ValidationExceptionHandler,
    TimeoutExceptionHandler,
    NestHttpExceptionHandler,

    // Provide handlers array for injection
    {
      provide: 'EXCEPTION_HANDLERS',
      useFactory: (
        prisma: PrismaExceptionHandler,
        jwt: JwtExceptionHandler,
        validation: ValidationExceptionHandler,
        timeout: TimeoutExceptionHandler,
        http: NestHttpExceptionHandler,
      ) => [prisma, jwt, validation, timeout, http],
      inject: [
        PrismaExceptionHandler,
        JwtExceptionHandler,
        ValidationExceptionHandler,
        TimeoutExceptionHandler,
        NestHttpExceptionHandler,
      ],
    },

    // Global exception filter
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
  exports: [
    // Re-export monitoring services for convenience
    MonitoringModule,
  ],
})
export class ExceptionModule {}
