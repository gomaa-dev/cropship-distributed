import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type SupplierUpdatedPayload = {
  businessName: string;
  location?: string;
  contactPhone?: string;
  contactEmail?: string;
};

export class SupplierUpdatedEvent extends DomainEvent<SupplierUpdatedPayload> {
  readonly eventName = 'SupplierUpdated';
}

