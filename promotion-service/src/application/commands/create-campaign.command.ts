import { UserCountry, CustomerType } from '@shared/domain/enums';

export interface CreateCampaignCommand {
  name: string;
  description?: string;
  targetSegment: string[];
  targetCountries: UserCountry[];
  targetCustomerTypes: CustomerType[];
  totalBudget?: bigint;
  maxRedemptions?: number;
  startsAt: Date;
  endsAt: Date;
  createdBy: string;
}
