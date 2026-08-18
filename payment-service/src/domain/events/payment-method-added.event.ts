import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PaymentMethodAddedPayload = {
  customerId: string;
  type: string;
  last4: string;
  gatewayProvider: string;
};

export class PaymentMethodAddedEvent extends DomainEvent<PaymentMethodAddedPayload> {
  readonly eventName = 'PaymentMethodAdded';
}
