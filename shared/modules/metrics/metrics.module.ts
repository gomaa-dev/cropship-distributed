import { BullModule } from '@nestjs/bullmq';
import { Global, Module } from '@nestjs/common';

import { COMMAND_QUEUES, SYSTEM_QUEUES } from '@shared/config/event-routing.config';

import { CacheModule } from '../cache/cache.module';
import { DatabaseModule } from '../database/database.module';
import { MonitoringModule } from '../monitoring/monitoring.module';
import { ErrorMetricsService } from './error-metrics.service';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';
import { MetricsController } from './metrics.controller';
import { PrometheusService } from './prometheus.service';

@Global()
@Module({
  imports: [
    CacheModule,
    DatabaseModule,
    MonitoringModule,
    BullModule.registerQueue(
      { name: COMMAND_QUEUES.NOTIFICATION_DISPATCH },
      { name: SYSTEM_QUEUES.AUDIT_CRITICAL },
    ),
  ],
  providers: [PrometheusService, HealthService, ErrorMetricsService],
  controllers: [MetricsController, HealthController],
  exports: [PrometheusService, HealthService, ErrorMetricsService],
})
export class MetricsModule {}
