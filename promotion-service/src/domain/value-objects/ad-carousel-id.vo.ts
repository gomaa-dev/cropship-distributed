import * as crypto from 'crypto';

export class AdCarouselId {
  private constructor(private readonly _value: string) {}

  static create(): AdCarouselId {
    return new AdCarouselId(crypto.randomUUID());
  }

  static fromString(value: string): AdCarouselId {
    return new AdCarouselId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: AdCarouselId): boolean {
    return this._value === other._value;
  }
}
