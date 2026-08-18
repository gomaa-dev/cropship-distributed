import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type StockAlertTriggeredPayload = {
  userId: string; // ← who set the alert,
  productId: string;
  targetPrice: number;
  currentPrice: number;
};

export class StockAlertTriggeredEvent extends DomainEvent<StockAlertTriggeredPayload> {
  readonly eventName = 'StockAlertTriggered';
}

