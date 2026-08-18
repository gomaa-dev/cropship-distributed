import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DefaultAddressChangedPayload = {
  newDefaultAddressId: string;
  country: string;
  postalCode?: string;
};

export class DefaultAddressChangedEvent extends DomainEvent<DefaultAddressChangedPayload> {
  readonly eventName = 'DefaultAddressChanged';
}

