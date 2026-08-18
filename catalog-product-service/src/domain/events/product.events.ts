import { DomainEvent } from '../../shared/domain/base/domain-event.base';

export class ProductCreatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string, public readonly sku: string) { super(aggregateId); }
}

export class ProductPriceUpdatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string, public readonly newPrice: number) { super(aggregateId); }
}

export class ProductDeactivatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string) { super(aggregateId); }
}

export class ProductActivatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string) { super(aggregateId); }
}

export class StockAddedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string, public readonly quantity: number) { super(aggregateId); }
}

export class StockRemovedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string, public readonly quantity: number) { super(aggregateId); }
}

export class ProductReviewAddedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string, public readonly reviewId: string) { super(aggregateId); }
}

export class ProductReviewRemovedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string, public readonly reviewId: string) { super(aggregateId); }
}

export class ProductReviewUpdatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string, public readonly reviewId: string) { super(aggregateId); }
}

export class ProductDiscountUpdatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string) { super(aggregateId); }
}

export class CategoryCreatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string) { super(aggregateId); }
}

export class CategoryUpdatedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string) { super(aggregateId); }
}

export class CategoryDeletedEvent extends DomainEvent {
  constructor(public readonly aggregateId: string) { super(aggregateId); }
}
