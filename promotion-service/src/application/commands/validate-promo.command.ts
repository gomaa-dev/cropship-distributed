export interface ValidatePromoCommand {
  code: string;
  customerId: string;
  orderTotal: bigint;
  deliveryFee: bigint;
  currency: string;
  isFirstOrder: boolean;
}
