import * as crypto from 'crypto';

// Add this at the top of your file
// one source of truth
export class CartId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('CartId cannot be empty');
  }

  // factories
  static create(): CartId {
    return new CartId(crypto.randomUUID());
  }
  static fromString(value: string): CartId {
    return new CartId(value);
  }

  get value(): string {
    return this._value;
  }

  // serializers
  toString(): string {
    return this._value;
  }

  // checks against other value objects
  equals(other: CartId): boolean {
    return this._value === other._value;
  }
}
