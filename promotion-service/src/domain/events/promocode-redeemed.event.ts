import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PromoCodeRedeemedPayload = {
  code: string;
  customerId: string;
  orderId: string;
  discountAmount: number;
};

export class PromoCodeRedeemedEvent extends DomainEvent<PromoCodeRedeemedPayload> {
  readonly eventName = 'PromoCodeRedeemed';
}

