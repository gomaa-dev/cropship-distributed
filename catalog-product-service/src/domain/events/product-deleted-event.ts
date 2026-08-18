import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductDeletedPayload = {
  sku: string | null;
  nameEn: string;
  nameAr: string;
  deletedBy: string | null;
  inventorySnapshot: {
    currentStock: number;
    reservedStock: number;
  };
};

/**
 * ProductDeleted Domain Event
 * Represents productDeleted occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductDeletedEvent extends DomainEvent<ProductDeletedPayload> {
  readonly eventName = 'ProductDeleted';
};



