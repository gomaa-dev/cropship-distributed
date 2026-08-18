import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { Queue } from 'bullmq';

import { getQueuesForEvent, isNotificationEvent } from '../../config/event-routing.config';
import { DomainEvent } from '../../domain/base/domain-event.base';
import { DomainJobData } from './domain-job-data.interface';
import { EventPublishOptions, EventPublisher } from './event-publisher.interface';
import { QueueNotFoundException } from './exceptions/queue-not-found.exception';

@Injectable()
export class BullMqEventPublisher implements EventPublisher, OnModuleInit {
  private readonly logger = new Logger(BullMqEventPublisher.name);
  private readonly queues = new Map<string, Queue>();

  constructor(private readonly moduleRef: ModuleRef) {}

  async onModuleInit() {
    // Wait for module initialization
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  async publish(event: DomainEvent, options?: EventPublishOptions): Promise<void> {
    const type = event.eventName;
    const queueNames = getQueuesForEvent(type);

    if (queueNames.length === 0) {
      this.logger.warn({ type }, `No queues configured for event: ${type}`);
      return;
    }

    // Standardize structure for BullMQ job data
    const recipientId = isNotificationEvent(type) ? event.getRecipientId() : null;

    const jobData: DomainJobData = {
      eventName: type,
      eventId: event.eventId,
      aggregateId: event.aggregateId,
      occurredAt: event.occurredAt.toISOString(),
      correlationId: event.correlationId,
      userId: event.userId,
      recipientId,
      causationId: event.causationId,
      payload: event.payload,
    };

    const results = await Promise.allSettled(
      queueNames.map((queueName) => this.publishToQueue(queueName, type, jobData, options)),
    );

    this.handleResults(type, queueNames, results, jobData.eventId);
  }

  async publishFromOutbox(jobData: DomainJobData, options?: EventPublishOptions): Promise<void> {
    const queueNames = getQueuesForEvent(jobData.eventName);

    if (queueNames.length === 0) {
      this.logger.warn({ eventName: jobData.eventName }, `No queues configured for event: ${jobData.eventName}`);
      return;
    }

    const results = await Promise.allSettled(
      queueNames.map((queueName) =>
        this.publishToQueue(queueName, jobData.eventName, jobData, options),
      ),
    );

    this.handleResults(jobData.eventName, queueNames, results, jobData.eventId);
  }

  private handleResults(
    type: string,
    queueNames: string[],
    results: PromiseSettledResult<void>[],
    eventId: string,
  ) {
    const failures = results.filter((r) => r.status === 'rejected');
    if (failures.length > 0) {
      this.logger.error(
        {
          eventName: type,
          eventId,
          failures: failures.map((f: PromiseRejectedResult) => ({
            reason: f.reason?.message || f.reason,
          })),
        },
        `Failed to publish ${type} to ${failures.length}/${queueNames.length} queue(s)`,
      );

      if (failures.length === queueNames.length) {
        throw new Error(
          `Failed to publish ${type} to all queues: ${failures.map((f: PromiseRejectedResult) => f.reason).join(', ')}`,
        );
      }
    }

    const successCount = results.filter((r) => r.status === 'fulfilled').length;
    this.logger.log(
      {
        eventId,
        queues: queueNames,
        eventType: type,
        successCount,
      },
      `Published ${type} to ${successCount}/${queueNames.length} queue(s)`,
    );
  }

  private async publishToQueue(
    queueName: string,
    type: string,
    jobData: DomainJobData,
    options?: EventPublishOptions,
  ): Promise<void> {
    const queue = this.getQueue(queueName);

    await queue.add(type, jobData, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
      removeOnComplete: 1000,
      removeOnFail: 5000,
      jobId: `${queueName}-${options?.idempotencyKey || jobData.eventId}`,
    });

    this.logger.debug(
      {
        eventId: jobData.eventId,
        queueName,
        eventType: type,
      },
      `Added ${type} to queue: ${queueName}`,
    );
  }

  private getQueue(queueName: string): Queue {
    let queue = this.queues.get(queueName);

    if (!queue) {
      try {
        queue = this.moduleRef.get<Queue>(`BullQueue_${queueName}`, { strict: false });
        this.queues.set(queueName, queue);
      } catch {
        throw new QueueNotFoundException(queueName);
      }
    }

    return queue;
  }

  isQueueRegistered(queueName: string): boolean {
    try {
      this.getQueue(queueName);
      return true;
    } catch {
      return false;
    }
  }
}
