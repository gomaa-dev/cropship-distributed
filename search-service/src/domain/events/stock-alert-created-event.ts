import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type StockAlertCreatedPayload = {
  userId: string;
  productId: string;
  targetPrice: number;
};

export class StockAlertCreatedEvent extends DomainEvent<StockAlertCreatedPayload> {
  readonly eventName = 'StockAlertCreated';
}

