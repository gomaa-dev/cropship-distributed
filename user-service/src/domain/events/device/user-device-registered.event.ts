import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { DevicePlatform } from '@shared/domain/enums';

export interface UserDeviceRegisteredPayload {
  userId: string;
  deviceToken: string;
  platform: DevicePlatform;
  deviceId?: string | null;
}

export class UserDeviceRegistered extends DomainEvent<UserDeviceRegisteredPayload> {
  readonly eventName = 'UserDeviceRegistered';

  constructor(
    aggregateId: string,
    payload: UserDeviceRegisteredPayload,
  ) {
    super(aggregateId, payload);
  }
}

