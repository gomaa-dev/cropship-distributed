import * as crypto from 'crypto';

export class WishlistItemId {
  private constructor(private readonly _value: string) {}

  static create(): WishlistItemId {
    return new WishlistItemId(crypto.randomUUID());
  }

  static fromString(value: string): WishlistItemId {
    return new WishlistItemId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: WishlistItemId): boolean {
    return this._value === other._value;
  }
}
