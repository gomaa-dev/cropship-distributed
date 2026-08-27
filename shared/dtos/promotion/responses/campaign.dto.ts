import { CampaignStatus, UserCountry, CustomerType } from '@shared/domain/enums';

export interface CampaignResponseDto {
  id: string;
  name: string;
  description: string | null;
  targetSegment: string[];
  targetCountries: UserCountry[];
  targetCustomerTypes: CustomerType[];
  totalBudget: string | null;
  spentBudget: string;
  maxRedemptions: number | null;
  totalRedemptions: number;
  startsAt: Date;
  endsAt: Date;
  status: CampaignStatus;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
}
