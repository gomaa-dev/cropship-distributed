import { DomainEvent } from '@shared/domain/base/domain-event.base';

export class CustomerCreatedEvent extends DomainEvent {
  readonly eventName = 'CustomerCreated';
}

