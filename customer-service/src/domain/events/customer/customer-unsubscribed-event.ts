import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CustomerUnsubscribedPayload = {
  billingReference: string;
  accessExpiresAt: Date;
  planId: string;
};

export class CustomerUnsubscribedEvent extends DomainEvent<CustomerUnsubscribedPayload> {
  readonly eventName = 'CustomerUnsubscribed';
}

