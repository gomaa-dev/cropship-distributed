import { PromoUsageResponseDto } from './promo-usage.dto';

export interface PromoUsageListResponseDto {
  items: PromoUsageResponseDto[];
  total: number;
}
