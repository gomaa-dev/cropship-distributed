import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { DriverStatus } from '@shared/domain/enums';

export type DriverStatusChangedPayload = {
  oldStatus: DriverStatus;
  newStatus: DriverStatus;
};

export class DriverStatusChangedEvent extends DomainEvent<DriverStatusChangedPayload> {
  readonly eventName = 'DriverStatusChanged';
}

