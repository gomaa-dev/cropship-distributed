import * as crypto from 'crypto';

export class InAppNotificationId {
  private constructor(private readonly _value: string) {}

  static create(): InAppNotificationId {
    return new InAppNotificationId(crypto.randomUUID());
  }

  static fromString(value: string): InAppNotificationId {
    return new InAppNotificationId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: InAppNotificationId): boolean {
    return this._value === other._value;
  }
}
