import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface UserDeviceDeactivatedPayload {
  userId: string;
  deviceToken: string;
}

export class UserDeviceDeactivated extends DomainEvent<UserDeviceDeactivatedPayload> {
  readonly eventName = 'UserDeviceDeactivated';

  constructor(
    aggregateId: string,
    payload: UserDeviceDeactivatedPayload,
  ) {
    super(aggregateId, payload);
  }
}

