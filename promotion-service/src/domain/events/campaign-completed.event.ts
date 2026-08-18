import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CampaignCompletedPayload = {
  totalRedemptions: number;
};

export class CampaignCompletedEvent extends DomainEvent<CampaignCompletedPayload> {
  readonly eventName = 'CampaignCompleted';
}

