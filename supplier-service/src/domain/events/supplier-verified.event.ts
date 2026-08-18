import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type SupplierVerifiedPayload = {
  isVerified: boolean;
  verificationDate: Date | null;
  notes: string;
};

export class SupplierVerifiedEvent extends DomainEvent<SupplierVerifiedPayload> {
  readonly eventName = 'SupplierVerified';
}

