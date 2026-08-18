import * as crypto from 'crypto';

export class PromoUsageId {
  private constructor(private readonly _value: string) {}

  static create(): PromoUsageId {
    return new PromoUsageId(crypto.randomUUID());
  }

  static fromString(value: string): PromoUsageId {
    return new PromoUsageId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: PromoUsageId): boolean {
    return this._value === other._value;
  }
}
