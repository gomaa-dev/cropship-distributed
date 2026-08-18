import * as crypto from 'crypto';

export class SettingsId {
  private constructor(private readonly _value: string) {}

  static create(): SettingsId {
    return new SettingsId(crypto.randomUUID());
  }

  static fromString(value: string): SettingsId {
    return new SettingsId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: SettingsId): boolean {
    return this._value === other._value;
  }
}
