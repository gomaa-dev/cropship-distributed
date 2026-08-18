import { DomainEvent, DomainEventOptions } from '../../shared/domain/base/domain-event.base';

export class CustomerCreatedEvent extends DomainEvent<any> {
  readonly eventName = 'CustomerCreatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class CustomerUpdatedEvent extends DomainEvent<any> {
  readonly eventName = 'CustomerUpdatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class AddressAddedEvent extends DomainEvent<any> {
  readonly eventName = 'AddressAddedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class AddressUpdatedEvent extends DomainEvent<any> {
  readonly eventName = 'AddressUpdatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class AddressRemovedEvent extends DomainEvent<any> {
  readonly eventName = 'AddressRemovedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class LoyaltyPointsEarnedEvent extends DomainEvent<any> {
  readonly eventName = 'LoyaltyPointsEarnedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class LoyaltyPointsRedeemedEvent extends DomainEvent<any> {
  readonly eventName = 'LoyaltyPointsRedeemedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class DefaultAddressChangedEvent extends DomainEvent<any> {
  readonly eventName = 'DefaultAddressChangedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class WishlistItemAddedEvent extends DomainEvent<any> {
  readonly eventName = 'WishlistItemAddedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class WishlistItemRemovedEvent extends DomainEvent<any> {
  readonly eventName = 'WishlistItemRemovedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class CustomerDeletedEvent extends DomainEvent<any> {
  readonly eventName = 'CustomerDeletedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class CustomerStatusChangedEvent extends DomainEvent<any> {
  readonly eventName = 'CustomerStatusChangedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class AddressVerifiedEvent extends DomainEvent<any> {
  readonly eventName = 'AddressVerifiedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class CustomerSuspendedEvent extends DomainEvent<any> {
  readonly eventName = 'CustomerSuspendedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class CustomerReactivatedEvent extends DomainEvent<any> {
  readonly eventName = 'CustomerReactivatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class LoyaltyTierUpgradedEvent extends DomainEvent<any> {
  readonly eventName = 'LoyaltyTierUpgradedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class LoyaltyTierDowngradedEvent extends DomainEvent<any> {
  readonly eventName = 'LoyaltyTierDowngradedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}

// SubscriptionPlan Events
export class SubscriptionPlanCreatedEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionPlanCreatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class SubscriptionPlanUpdatedEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionPlanUpdatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class SubscriptionPlanDeactivatedEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionPlanDeactivatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class SubscriptionPlanActivatedEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionPlanActivatedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class SubscriptionSubscribedEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionSubscribedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class SubscriptionRenewedEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionRenewedEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class SubscriptionCanceledEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionCanceledEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
export class SubscriptionExpiredEvent extends DomainEvent<any> {
  readonly eventName = 'SubscriptionExpiredEvent';
  constructor(aggregateId: string, payload: any, options?: DomainEventOptions) {
    super(aggregateId, payload, options);
  }
}
