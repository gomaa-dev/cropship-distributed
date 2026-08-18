import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CustomerSubscriptionInitiatedPayload = {
  planId: number;
  planName: string;
  price: number;
  customerEmail: string;
};

export class CustomerSubscriptionInitiatedEvent extends DomainEvent<CustomerSubscriptionInitiatedPayload> {
  readonly eventName = 'CustomerSubscribed';
}

