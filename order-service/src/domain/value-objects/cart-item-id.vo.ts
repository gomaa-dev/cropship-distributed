import * as crypto from 'crypto';

export class CartItemId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('CartItemId cannot be empty');
  }

  // factories
  static create(): CartItemId {
    return new CartItemId(crypto.randomUUID());
  }
  static fromString(value: string): CartItemId {
    return new CartItemId(value);
  }

  get value(): string {
    return this._value;
  }

  // serializers
  toString(): string {
    return this._value;
  }

  // checks against other value objects
  equals(other: CartItemId): boolean {
    return this._value === other._value;
  }
}
