import * as crypto from 'crypto';

export class DeliveryId {
  private constructor(private readonly _value: string) {
    if (!_value) throw new Error('DeliveryId cannot be empty');
  }

  static create(): DeliveryId {
    return new DeliveryId(crypto.randomUUID());
  }

  static fromString(value: string): DeliveryId {
    return new DeliveryId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: DeliveryId): boolean {
    return this._value === other._value;
  }
}