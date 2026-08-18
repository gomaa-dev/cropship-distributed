import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';
import { SystemConfigId, SystemConfigKey, ConfigValue } from '../types/system-config.types';
import { InvalidConfigValueException } from '../exceptions/system-config.exceptions';
import { SystemConfigCreated, SystemConfigUpdated, SystemConfigDeactivated } from '../events/system-config.events';

export interface SystemConfigProps {
  id: SystemConfigId;
  key: SystemConfigKey;
  country: UserCountry | null;
  description: string | null;
  valueType: SystemConfigValueType;
  valueAmountCents: bigint | null;
  valueInt: number | null;
  valueBoolean: boolean | null;
  valueJson: unknown | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class SystemConfig extends BaseAggregateRoot<SystemConfigProps> {
  private constructor(private readonly _props: SystemConfigProps) {
    super();
    this.validateInvariants();
  }

  override get id(): SystemConfigId {
    return this._props.id;
  }

  get key(): SystemConfigKey {
    return this._props.key;
  }

  get country(): UserCountry | null {
    return this._props.country;
  }

  get description(): string | null {
    return this._props.description;
  }

  get valueType(): SystemConfigValueType {
    return this._props.valueType;
  }

  get valueAmountCents(): bigint | null {
    return this._props.valueAmountCents;
  }

  get valueInt(): number | null {
    return this._props.valueInt;
  }

  get valueBoolean(): boolean | null {
    return this._props.valueBoolean;
  }

  get valueJson(): unknown | null {
    return this._props.valueJson;
  }

  get isActive(): boolean {
    return this._props.isActive;
  }

  get createdAt(): Date {
    return new Date(this._props.createdAt);
  }

  get updatedAt(): Date {
    return new Date(this._props.updatedAt);
  }

  get resolvedValue(): ConfigValue {
    switch (this._props.valueType) {
      case SystemConfigValueType.AMOUNT_CENTS:
        return { type: 'AMOUNT_CENTS', value: this._props.valueAmountCents! };
      case SystemConfigValueType.INTEGER:
        return { type: 'INTEGER', value: this._props.valueInt! };
      case SystemConfigValueType.BOOLEAN:
        return { type: 'BOOLEAN', value: this._props.valueBoolean! };
      case SystemConfigValueType.JSON:
        return { type: 'JSON', value: this._props.valueJson! };
    }
  }

  private validateInvariants(): void {
    if (!this._props.id) {
      throw new InvalidConfigValueException('Aggregate ID is required.');
    }
    if (!this._props.key) {
      throw new InvalidConfigValueException('Key VO is required.');
    }
    if (this._props.version < 1) {
      throw new InvalidConfigValueException('Version must be greater than or equal to 1.');
    }

    const { valueType, valueAmountCents, valueInt, valueBoolean, valueJson } = this._props;
    const amountCentsPopulated = valueAmountCents !== null;
    const intPopulated = valueInt !== null;
    const booleanPopulated = valueBoolean !== null;
    const jsonPopulated = valueJson !== null;

    const count = [amountCentsPopulated, intPopulated, booleanPopulated, jsonPopulated].filter(Boolean).length;
    if (count !== 1) {
      throw new InvalidConfigValueException(
        `SystemConfig must have exactly one value column populated. Found ${count} populated columns.`,
      );
    }

    if (valueType === SystemConfigValueType.AMOUNT_CENTS && !amountCentsPopulated) {
      throw new InvalidConfigValueException('valueAmountCents must be populated for AMOUNT_CENTS type.');
    }
    if (valueType === SystemConfigValueType.INTEGER && !intPopulated) {
      throw new InvalidConfigValueException('valueInt must be populated for INTEGER type.');
    }
    if (valueType === SystemConfigValueType.BOOLEAN && !booleanPopulated) {
      throw new InvalidConfigValueException('valueBoolean must be populated for BOOLEAN type.');
    }
    if (valueType === SystemConfigValueType.JSON && !jsonPopulated) {
      throw new InvalidConfigValueException('valueJson must be populated for JSON type.');
    }
  }

  static create(command: {
    id?: string;
    key: string;
    country: UserCountry | null;
    description?: string | null;
    valueType: SystemConfigValueType;
    valueAmountCents?: bigint | null;
    valueInt?: number | null;
    valueBoolean?: boolean | null;
    valueJson?: unknown | null;
  }): SystemConfig {
    const keyVo = SystemConfigKey.create(command.key);
    const idVo = command.id ? SystemConfigId.fromString(command.id) : SystemConfigId.create();
    const props: SystemConfigProps = {
      id: idVo,
      key: keyVo,
      country: command.country,
      description: command.description ?? null,
      valueType: command.valueType,
      valueAmountCents: command.valueAmountCents ?? null,
      valueInt: command.valueInt ?? null,
      valueBoolean: command.valueBoolean ?? null,
      valueJson: command.valueJson ?? null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
    };

    const config = new SystemConfig(props);
    config.hydrateVersion(1);

    let rawValue: unknown;
    if (command.valueType === SystemConfigValueType.AMOUNT_CENTS) rawValue = command.valueAmountCents;
    else if (command.valueType === SystemConfigValueType.INTEGER) rawValue = command.valueInt;
    else if (command.valueType === SystemConfigValueType.BOOLEAN) rawValue = command.valueBoolean;
    else rawValue = command.valueJson;

    config.addEvent(
      new SystemConfigCreated(config.id.toString(), {
        key: config.key.toString(),
        country: config.country,
        valueType: config.valueType,
        value: rawValue,
        description: config.description,
      }),
    );

    return config;
  }

  static rehydrate(props: SystemConfigProps): SystemConfig {
    const config = new SystemConfig(props);
    config.hydrateVersion(props.version);
    return config;
  }

  updateValue(command: {
    description?: string | null;
    valueType: SystemConfigValueType;
    valueAmountCents?: bigint | null;
    valueInt?: number | null;
    valueBoolean?: boolean | null;
    valueJson?: unknown | null;
    isActive?: boolean;
  }): void {
    const previousRawValue = this.getRawValue();

    if (command.description !== undefined) {
      this._props.description = command.description;
    }
    if (command.isActive !== undefined) {
      this._props.isActive = command.isActive;
    }

    this._props.valueType = command.valueType;
    this._props.valueAmountCents = command.valueAmountCents ?? null;
    this._props.valueInt = command.valueInt ?? null;
    this._props.valueBoolean = command.valueBoolean ?? null;
    this._props.valueJson = command.valueJson ?? null;
    this._props.updatedAt = new Date();

    this.validateInvariants();

    const newRawValue = this.getRawValue();

    this.addEvent(
      new SystemConfigUpdated(this.id.toString(), {
        key: this.key.toString(),
        country: this.country,
        valueType: this.valueType,
        previousValue: previousRawValue,
        newValue: newRawValue,
        description: this.description,
      }),
    );
  }

  deactivate(): void {
    if (!this._props.isActive) {
      return;
    }
    this._props.isActive = false;
    this._props.updatedAt = new Date();
    this.validateInvariants();

    this.addEvent(
      new SystemConfigDeactivated(this.id.toString(), {
        key: this.key.toString(),
        country: this.country,
      }),
    );
  }

  private getRawValue(): unknown {
    switch (this._props.valueType) {
      case SystemConfigValueType.AMOUNT_CENTS:
        return this._props.valueAmountCents;
      case SystemConfigValueType.INTEGER:
        return this._props.valueInt;
      case SystemConfigValueType.BOOLEAN:
        return this._props.valueBoolean;
      case SystemConfigValueType.JSON:
        return this._props.valueJson;
    }
  }

  override getOriginalState(): SystemConfigProps {
    return {
      ...this._props,
    };
  }
}

