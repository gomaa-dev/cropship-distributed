import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type AddressAddedPayload = {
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

export class AddressAddedEvent extends DomainEvent<AddressAddedPayload> {
  readonly eventName = 'AddressAdded';
}

