import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type AddressRemovedPayload = {
  addressId: string;
};

export class AddressRemovedEvent extends DomainEvent<AddressRemovedPayload> {
  readonly eventName = 'AddressRemoved';
}

