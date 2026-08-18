import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';

import { DatabaseModule } from '../../modules/database/database.module';
import { EventsModule } from '../events/events.module';
import { OutboxCleanupService } from './outbox-cleanup.service';
import { OutboxHealthController } from './outbox-health.controller';
import { OutboxMetricsService } from './outbox-metrics.service';
import { OutboxRelayService } from './outbox-relay.service';
import { OutboxDeadLetterRepository } from './outbox-dead-letter.repository';

@Module({
  imports: [DatabaseModule, EventsModule],

  providers: [
    OutboxRelayService,
    OutboxMetricsService,
    OutboxCleanupService,
    OutboxDeadLetterRepository,
  ],

  controllers: [OutboxHealthController],

  exports: [OutboxMetricsService],
})
export class OutboxModule {}
