import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PromoCodeCreatedPayload = {
  code: string;
  campaignId: string | null;
  discountAmount?: number;
  discountPercentage?: number;
};

export class PromoCodeCreatedEvent extends DomainEvent<PromoCodeCreatedPayload> {
  readonly eventName = 'PromoCodeCreated';
}

