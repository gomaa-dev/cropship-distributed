export class PromoCodeValue {
  private readonly _value: string;

  private constructor(value: string) {
    this.validate(value);
    this._value = value.toUpperCase();
  }

  static fromString(value: string): PromoCodeValue {
    return new PromoCodeValue(value);
  }

  private validate(value: string): void {
    if (!value || value.length < 3 || value.length > 50) {
      throw new Error('Promo code must be between 3 and 50 characters');
    }
    if (!/^[A-Z0-9-]+$/i.test(value)) {
      throw new Error('Promo code can only contain alphanumeric characters and hyphens');
    }
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: PromoCodeValue): boolean {
    return this._value === other._value;
  }
}
