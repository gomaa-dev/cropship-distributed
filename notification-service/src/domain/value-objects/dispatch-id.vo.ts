import * as crypto from 'crypto';

export class DispatchId {
  private constructor(private readonly _value: string) {}

  static create(): DispatchId {
    return new DispatchId(crypto.randomUUID());
  }

  static fromString(value: string): DispatchId {
    return new DispatchId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: DispatchId): boolean {
    return this._value === other._value;
  }
}
