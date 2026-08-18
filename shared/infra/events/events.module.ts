import { BullModule } from '@nestjs/bullmq';
import { Global, Module } from '@nestjs/common';

import { getAllQueueNames } from '../../config/event-routing.config';
import { BullMqEventPublisher } from './bullmq-event-publisher.service';
import { EventPublisher } from './event-publisher.interface';

@Global()
@Module({
  imports: [
    ...getAllQueueNames().map((name) =>
      BullModule.registerQueue({
        name,
      }),
    ),
  ],
  providers: [
    {
      provide: EventPublisher,
      useClass: BullMqEventPublisher,
    },
  ],
  exports: [EventPublisher, BullModule],
})
export class EventsModule {}
