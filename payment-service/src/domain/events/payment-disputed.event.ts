import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PaymentDisputedPayload = {
  orderId: string;
  reason: string;
  amount: number;
};

export class PaymentDisputedEvent extends DomainEvent<PaymentDisputedPayload> {
  readonly eventName = 'PaymentDisputed';
}
