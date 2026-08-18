import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { ProductSpecifications } from '@shared/domain/types/product-specifications.type';

export type ProductSpecificationsUpdatedPayload = {
  oldSpecifications: ProductSpecifications | null;
  newSpecifications: ProductSpecifications | null;
};

/**
 * ProductSpecificationsUpdated Domain Event
 * Emitted when product specifications are updated
 */
export class ProductSpecificationsUpdatedEvent extends DomainEvent<ProductSpecificationsUpdatedPayload> {
  readonly eventName = 'ProductSpecificationsUpdated';
}

