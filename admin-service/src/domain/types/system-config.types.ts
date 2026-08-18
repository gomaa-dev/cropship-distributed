import * as crypto from 'crypto';
import { InvalidConfigValueException } from '../exceptions/system-config.exceptions';

export class SystemConfigId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new InvalidConfigValueException('SystemConfigId cannot be empty');
  }

  static create(): SystemConfigId {
    return new SystemConfigId(crypto.randomUUID());
  }

  static fromString(value: string): SystemConfigId {
    return new SystemConfigId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: SystemConfigId): boolean {
    return this._value === other._value;
  }
}

export class SystemConfigKey {
  private constructor(private readonly value: string) {
    this.validate(value);
  }

  private validate(val: string): void {
    if (!val || val.trim().length === 0) {
      throw new InvalidConfigValueException('Configuration key cannot be empty.');
    }
    if (val.length > 100) {
      throw new InvalidConfigValueException('Configuration key length cannot exceed 100 characters.');
    }
    const regex = /^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/;
    if (!regex.test(val)) {
      throw new InvalidConfigValueException(`Configuration key "${val}" must be in UPPER_SNAKE_CASE format.`);
    }
  }

  static create(value: string): SystemConfigKey {
    return new SystemConfigKey(value.trim());
  }

  static fromString(value: string): SystemConfigKey {
    return new SystemConfigKey(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: SystemConfigKey): boolean {
    return this.value === other.toString();
  }
}

export type ConfigValue =
  | { type: 'AMOUNT_CENTS'; value: bigint }
  | { type: 'INTEGER'; value: number }
  | { type: 'BOOLEAN'; value: boolean }
  | { type: 'JSON'; value: unknown };

