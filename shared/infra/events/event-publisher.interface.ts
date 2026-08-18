import { DomainEvent } from '../../domain/base/domain-event.base';
import { DomainJobData } from './domain-job-data.interface';

export interface EventPublishOptions {
  idempotencyKey?: string;
}

export abstract class EventPublisher {
  abstract publish(event: DomainEvent, options?: EventPublishOptions): Promise<void>;

  // /** @deprecated Use publish(event) instead */
  // abstract publishLegacy(
  //   type: string,
  //   payload: Record<string, unknown>,
  //   options?: EventPublishOptions,
  // ): Promise<void>;

  /** Publish an already-structured DomainJobData from outbox relay */
  abstract publishFromOutbox(jobData: DomainJobData, options?: EventPublishOptions): Promise<void>;
}
