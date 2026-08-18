export class TokenId {
  private constructor(private readonly _value: number) {}

  static create(): TokenId {
    return new TokenId(0);
  }

  static fromNumber(value: number): TokenId {
    if (value < 0) {
      throw new Error('TokenId must be a non-negative number');
    }
    return new TokenId(value);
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

  equals(other: TokenId): boolean {
    return this._value === other._value;
  }
}
