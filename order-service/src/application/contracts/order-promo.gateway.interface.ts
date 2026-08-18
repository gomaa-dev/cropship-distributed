export abstract class IOrderPromoGateway {
  abstract releasePromoUsage(promoCodeId: string): Promise<void>;
}

