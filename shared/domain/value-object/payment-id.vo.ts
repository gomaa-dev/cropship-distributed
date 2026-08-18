import * as crypto from 'crypto';

export class PaymentId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('PaymentId cannot be empty');
  }

  static create(): PaymentId {
    return new PaymentId(crypto.randomUUID());
  }

  static fromString(value: string): PaymentId {
    return new PaymentId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: PaymentId): boolean {
    return this._value === other._value;
  }
}
