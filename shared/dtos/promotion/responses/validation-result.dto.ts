export interface ValidationResultDto {
  isValid: boolean;
  discountAmount: string;
  currency: string;
  orderTotalAfter?: string;
  promoCodeId?: string;
  reason?: string;
  message?: string;
}
