import * as crypto from 'crypto';

export class AddressId {
  private constructor(private readonly value: string) {
    if (!value) throw new Error('AddressId cannot be empty');
  }

  static create(): AddressId {
    return new AddressId(crypto.randomUUID());
  }

  static fromString(value: string): AddressId {
    return new AddressId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: AddressId): boolean {
    return this.value === other.value;
  }
}
