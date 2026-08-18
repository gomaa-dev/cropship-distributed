export class SessionId {
  private constructor(private readonly _value: number) {}

  static create(): SessionId {
    return new SessionId(0);
  }

  static fromNumber(value: number): SessionId {
    if (value < 0) {
      throw new Error('SessionId must be a non-negative number');
    }
    return new SessionId(value);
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

  equals(other: SessionId): boolean {
    return this._value === other._value;
  }
}
