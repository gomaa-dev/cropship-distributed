import * as crypto from 'crypto';

export class DriverId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('DriverId cannot be empty');
  }

  static create(): DriverId {
    return new DriverId(crypto.randomUUID());
  }

  static fromString(value: string): DriverId {
    return new DriverId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: DriverId): boolean {
    return this._value === other._value;
  }
}