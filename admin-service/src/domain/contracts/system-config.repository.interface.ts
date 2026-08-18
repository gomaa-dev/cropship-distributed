import { UserCountry } from '@shared/domain/enums';
import { SystemConfig } from '../aggregates/system-config.aggregate';
import { SystemConfigKey } from '../types/system-config.types';

export abstract class ISystemConfigRepository {
  abstract save(config: SystemConfig): Promise<void>;
  abstract findById(id: string): Promise<SystemConfig | null>;
  abstract findByKeyAndCountry(key: SystemConfigKey, country: UserCountry | null): Promise<SystemConfig | null>;
  abstract findActiveByKey(key: SystemConfigKey): Promise<SystemConfig[]>;
}



