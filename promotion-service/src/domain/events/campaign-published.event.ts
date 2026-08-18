import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CampaignPublishedPayload = {
  name: string;
  startDate: Date;
  endDate: Date;
};

export class CampaignPublishedEvent extends DomainEvent<CampaignPublishedPayload> {
  readonly eventName = 'CampaignPublished';
}

