import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type PasswordResetCompletedPayload = {};

/**
 * PasswordResetCompleted Domain Event
 */
export class PasswordResetCompletedEvent extends DomainEvent<PasswordResetCompletedPayload> {
  readonly eventName = 'PasswordResetCompleted';

  constructor(
    aggregateId: string,
    payload: PasswordResetCompletedPayload,
    options?: DomainEventOptions,
  ) {
    super(aggregateId, payload, options);
  }

  override isLoggable(): boolean {
    return true;
  }
}
