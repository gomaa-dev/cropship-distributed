import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type StockAlertDeletedPayload = {
  userId: string;
  productId: string;
};

export class StockAlertDeletedEvent extends DomainEvent<StockAlertDeletedPayload> {
  readonly eventName = 'StockAlertDeleted';
}

