export interface UpdatePromoCodeCommand {
  id: string;
  maxUsesTotal?: number;
  maxUsesPerCustomer?: number;
  validUntil?: Date;
  isActive?: boolean;
  updatedBy: string;
}
