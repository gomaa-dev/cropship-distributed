import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type LoyaltyPointsRedeemedPayload = {
  pointsRedeemed: number;
  reason: string;
  remainingBalance: number;
  estimatedValueCents: number;
};

export class LoyaltyPointsRedeemedEvent extends DomainEvent<LoyaltyPointsRedeemedPayload> {
  readonly eventName = 'LoyaltyPointsRedeemed';
}

