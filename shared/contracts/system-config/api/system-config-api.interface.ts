import { UserCountry } from '@shared/domain/enums';

export interface ResolvedConfigValueDto {
  key: string;
  country: UserCountry | null;
  valueType: string;
  valueAmountCents: string | null; // bigint serialized as string
  valueInt: number | null;
  valueBoolean: boolean | null;
  valueJson: unknown | null;
  isGlobalFallback: boolean;
}

export abstract class ISystemConfigApi {
  abstract resolve(key: string, country: UserCountry | null): Promise<ResolvedConfigValueDto>;
  abstract resolveAmountCents(key: string, country: UserCountry | null): Promise<bigint>;
  abstract resolveInt(key: string, country: UserCountry | null): Promise<number>;
  abstract resolveBoolean(key: string, country: UserCountry | null): Promise<boolean>;
}
