import * as crypto from 'crypto';

export class RefundRequestId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('RefundRequestId cannot be empty');
  }

  static create(): RefundRequestId {
    return new RefundRequestId(crypto.randomUUID());
  }

  static fromString(value: string): RefundRequestId {
    return new RefundRequestId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: RefundRequestId): boolean {
    return this._value === other._value;
  }
}
