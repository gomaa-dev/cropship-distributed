import crypto from 'crypto';

export class CustomerAddressId {
  private constructor(private readonly value: string) {}

  static create(): CustomerAddressId {
    return new CustomerAddressId(crypto.randomUUID());
  }

  static fromString(value: string): CustomerAddressId {
    return new CustomerAddressId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: CustomerAddressId): boolean {
    return this.value === other.value;
  }
}
