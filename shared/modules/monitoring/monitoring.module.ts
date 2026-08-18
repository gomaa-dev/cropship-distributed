import { Module } from '@nestjs/common';

import { EventsModule } from '../../infra/events/events.module';
import { CacheModule } from '../cache/cache.module';
import { MonitoringController } from './monitoring.controller';
import { CircuitBreakerService } from './services/circut-breaker.service';
import { CorrelationIdService } from './services/correlation.service';

@Module({
  imports: [CacheModule, EventsModule],
  providers: [CircuitBreakerService, CorrelationIdService],
  controllers: [MonitoringController],
  exports: [CircuitBreakerService, CorrelationIdService],
})
export class MonitoringModule {}
