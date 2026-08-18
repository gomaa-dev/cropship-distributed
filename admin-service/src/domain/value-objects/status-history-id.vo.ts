import * as crypto from 'crypto';

export class StatusHistoryId {
  private constructor(private readonly _value: string) {}

  static create(): StatusHistoryId {
    return new StatusHistoryId(crypto.randomUUID());
  }

  static fromString(value: string): StatusHistoryId {
    return new StatusHistoryId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: StatusHistoryId): boolean {
    return this._value === other._value;
  }
}
