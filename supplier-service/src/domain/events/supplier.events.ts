// @ts-nocheck
export class DomainEvent {}

export class SupplierCreatedEvent extends DomainEvent {
  constructor(public supplierId: string, public type: string) {
    super();
  }
}

export class SupplierUpdatedEvent extends DomainEvent {
  constructor(public supplierId: string) {
    super();
  }
}

export class SupplierVerifiedEvent extends DomainEvent {
  constructor(public supplierId: string, public userId: string) {
    super();
  }
}
