// @shared/infrastructure/events/base-bullmq.publisher.ts
import { Logger } from '@nestjs/common';
import { Queue } from 'bullmq';
import { CorrelationIdService } from '@shared/modules/monitoring/services/correlation.service';

import { DomainEvent } from '../../domain/base/domain-event.base';

export abstract class BaseBullMqPublisher {
  protected abstract readonly queue: Queue;
  protected abstract readonly queueName: string;
  protected readonly logger = new Logger(BaseBullMqPublisher.name);

  constructor(protected readonly correlationIdService: CorrelationIdService) {}

  publishAll = async (events: DomainEvent<Record<string, unknown>>[]): Promise<void> => {
    if (events.length === 0) return;

    const correlationId = this.correlationIdService.generate();

    const jobs = events.map((event) => ({
      name: event.eventName,
      data: {
        eventId: event.eventId,
        aggregateId: event.aggregateId,
        eventName: event.eventName,
        payload: event.payload,
        occurredAt: event.occurredAt,
        correlationId: event.correlationId,
        userId: event.userId,
        causationId: event.causationId,
      },
      opts: {
        attempts: 3,
        backoff: { type: 'exponential', delay: 1000 },
        removeOnComplete: true,
      },
    }));

    await this.queue.addBulk(jobs);

    this.logger.debug({ length: events.length, queueName: this.queueName, correlationId }, `Published ${events.length} events to ${this.queueName} [Correlation: ${correlationId}]`);
  };
}

