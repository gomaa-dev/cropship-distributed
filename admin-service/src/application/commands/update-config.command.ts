import { SystemConfigValueType } from '@shared/domain/enums';

export interface UpdateConfigCommand {
  readonly id: string;
  readonly description: string | null;
  readonly valueType: SystemConfigValueType;
  readonly valueAmountCents: bigint | null;
  readonly valueInt: number | null;
  readonly valueBoolean: boolean | null;
  readonly valueJson: unknown | null;
  readonly isActive: boolean;
  readonly version: number;
}
