import { CampaignResponseDto } from './campaign.dto';

export interface CampaignListResponseDto {
  items: CampaignResponseDto[];
  total: number;
}
