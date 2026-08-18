import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';

export interface CreateConfigCommand {
  readonly key: string;
  readonly country: UserCountry | null;
  readonly description: string | null;
  readonly valueType: SystemConfigValueType;
  readonly valueAmountCents: bigint | null;
  readonly valueInt: number | null;
  readonly valueBoolean: boolean | null;
  readonly valueJson: unknown | null;
}
