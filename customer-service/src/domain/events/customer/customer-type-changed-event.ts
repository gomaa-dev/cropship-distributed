import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { CustomerType } from '@shared/domain/enums';

export type CustomerTypeChangedPayload = {
  oldType: CustomerType;
  newType: CustomerType;
};

export class CustomerTypeChangedEvent extends DomainEvent<CustomerTypeChangedPayload> {
  readonly eventName = 'CustomerTypeChanged';
}
