import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';
import { SystemConfigKey } from '../types/system-config.types';

export class SystemConfigCreated extends DomainEvent<{
  key: string;
  country: UserCountry | null;
  valueType: SystemConfigValueType;
  value: unknown;
  description: string | null;
}> {
  readonly eventName = 'SystemConfigCreated';
}

export class SystemConfigUpdated extends DomainEvent<{
  key: string;
  country: UserCountry | null;
  valueType: SystemConfigValueType;
  previousValue: unknown;
  newValue: unknown;
  description: string | null;
}> {
  readonly eventName = 'SystemConfigUpdated';
}

export class SystemConfigDeactivated extends DomainEvent<{
  key: string;
  country: UserCountry | null;
}> {
  readonly eventName = 'SystemConfigDeactivated';
}

