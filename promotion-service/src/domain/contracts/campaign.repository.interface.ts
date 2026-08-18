import { PromotionCampaign } from '../aggregates/promotion-campaign.aggregate';
import { CampaignId } from '../value-objects/campaign-id.vo';

export abstract class ICampaignRepository {
  abstract save(campaign: PromotionCampaign): Promise<void>;
  abstract findById(id: CampaignId): Promise<PromotionCampaign | null>;
  abstract exists(id: CampaignId): Promise<boolean>;
  abstract delete(id: CampaignId, version: number): Promise<void>;
}

