import { PromoCodeResponseDto } from './promo-code.dto';

export interface PromoCodeListResponseDto {
  items: PromoCodeResponseDto[];
  total: number;
}
