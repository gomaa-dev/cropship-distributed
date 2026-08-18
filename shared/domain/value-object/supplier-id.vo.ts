import * as crypto from 'crypto';

// Add this at the top of your file
// one source of truth
export class SupplierId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('SupplierId cannot be empty');
  }

  // factories
  static create(): SupplierId {
    return new SupplierId(crypto.randomUUID());
  }
  static fromString(value: string): SupplierId {
    return new SupplierId(value);
  }

  get value(): string {
    return this._value;
  }

  // serializers
  toString(): string {
    return this._value;
  }

  // checks against other value objects
  equals(other: SupplierId): boolean {
    return this._value === other._value;
  }
}
