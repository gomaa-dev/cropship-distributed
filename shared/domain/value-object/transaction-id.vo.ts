import * as crypto from 'crypto';

export class TransactionId {
  private constructor(private readonly value: string) {
    if (!value) throw new Error('TransactionId cannot be empty');
  }

  static create(): TransactionId {
    return new TransactionId(crypto.randomUUID());
  }

  static fromString(value: string): TransactionId {
    return new TransactionId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: TransactionId): boolean {
    return this.value === other.value;
  }
}