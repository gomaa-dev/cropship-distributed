import * as crypto from 'crypto';

export class PromoCodeId {
  private constructor(private readonly _value: string) {}

  static create(): PromoCodeId {
    return new PromoCodeId(crypto.randomUUID());
  }

  static fromString(value: string): PromoCodeId {
    return new PromoCodeId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: PromoCodeId): boolean {
    return this._value === other._value;
  }
}
