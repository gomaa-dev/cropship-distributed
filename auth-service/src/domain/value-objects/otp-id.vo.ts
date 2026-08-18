export class OTPId {
  private constructor(private readonly _value: number) {}

  static create(): OTPId {
    return new OTPId(0);
  }

  static fromNumber(value: number): OTPId {
    if (value < 0) {
      throw new Error('OTPId must be a non-negative number');
    }
    return new OTPId(value);
  }

  toNumber(): number {
    return this._value;
  }

  isUnassigned(): boolean {
    return this._value === 0;
  }

  get value(): string {
    return this._value.toString();
  }

  toString(): string {
    return this._value.toString();
  }

  equals(other: OTPId): boolean {
    return this._value === other._value;
  }
}
