import * as crypto from 'crypto';

export class AdminId {
  private constructor(private readonly _value: string) {}

  static create(): AdminId {
    return new AdminId(crypto.randomUUID());
  }

  static fromString(value: string): AdminId {
    return new AdminId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: AdminId): boolean {
    return this._value === other._value;
  }
}
