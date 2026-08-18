import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PaymentAuthorizedPayload = {
  orderId: string;
  customerId: string;
};

export class PaymentAuthorizedEvent extends DomainEvent<PaymentAuthorizedPayload> {
  readonly eventName = 'PaymentAuthorized';
}
