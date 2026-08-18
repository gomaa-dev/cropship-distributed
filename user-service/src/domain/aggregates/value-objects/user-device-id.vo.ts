import * as crypto from 'crypto';

export class UserDeviceId {
  private constructor(private readonly _value: string) {}

  static create(): UserDeviceId {
    return new UserDeviceId(crypto.randomUUID());
  }

  static fromString(value: string): UserDeviceId {
    return new UserDeviceId(value);
  }

  get value(): string {
    return this._value;
  }

  equals(other: UserDeviceId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
