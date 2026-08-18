import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type AddressUpdatedPayload = {
  addressId: string;
  type: string;
  fullAddress: {
    street: string;
    buildingNo: string;
    floor?: string;
    landmark?: string;
    city: string;
    state?: string;
    country: string;
    postalCode?: string;
    latitude?: number;
    longitude?: number;
  };
};

export class AddressUpdatedEvent extends DomainEvent<AddressUpdatedPayload> {
  readonly eventName = 'AddressUpdated';
}

