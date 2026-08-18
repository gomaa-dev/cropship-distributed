import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type SupplierCreatedPayload = {
  userId: string;
  type: string;
  businessName: string;
};

export class SupplierCreatedEvent extends DomainEvent<SupplierCreatedPayload> {
  readonly eventName = 'SupplierCreated';
}

