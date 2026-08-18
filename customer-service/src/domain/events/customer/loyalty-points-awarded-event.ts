import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type LoyaltyPointsAwardedPayload = {
  points: number;
  reason: string;
  orderId?: string;
  balanceAfter: number;
};

export class LoyaltyPointsAwardedEvent extends DomainEvent<LoyaltyPointsAwardedPayload> {
  readonly eventName = 'LoyaltyPointsAwarded';
}

