import * as crypto from 'crypto';

export class CaseId {
  private constructor(private readonly _value: string) {}

  static create(): CaseId {
    return new CaseId(crypto.randomUUID());
  }

  static fromString(value: string): CaseId {
    return new CaseId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: CaseId): boolean {
    return this._value === other._value;
  }
}
