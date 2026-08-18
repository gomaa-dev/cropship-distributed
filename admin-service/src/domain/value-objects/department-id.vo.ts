import * as crypto from 'crypto';

export class DepartmentId {
  private constructor(private readonly _value: string) {}

  static create(): DepartmentId {
    return new DepartmentId(crypto.randomUUID());
  }

  static fromString(value: string): DepartmentId {
    return new DepartmentId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: DepartmentId): boolean {
    return this._value === other._value;
  }
}
