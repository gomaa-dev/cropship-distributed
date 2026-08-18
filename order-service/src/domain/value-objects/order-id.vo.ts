import * as crypto from 'crypto';

export class OrderId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('OrderId cannot be empty');
  }

  static create(): OrderId {
    return new OrderId(crypto.randomUUID());
  }

  static fromString(value: string): OrderId {
    return new OrderId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: OrderId): boolean {
    return this._value === other._value;
  }
}
