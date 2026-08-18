import * as crypto from 'crypto';

// Add this at the top of your file
// one source of truth
export class CustomerId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('CustomerId cannot be empty');
  }

  // factories
  static create(): CustomerId {
    return new CustomerId(crypto.randomUUID());
  }
  static fromString(value: string): CustomerId {
    return new CustomerId(value);
  }

  get value(): string {
    return this._value;
  }

  // serializers
  toString(): string {
    return this._value;
  }

  // checks against other value objects
  equals(other: CustomerId): boolean {
    return this._value === other._value;
  }
}
