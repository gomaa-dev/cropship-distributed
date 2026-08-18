import * as crypto from 'crypto';

export class LoyaltyTransactionId {
  private constructor(private readonly value: string) {}

  static create(): LoyaltyTransactionId {
    return new LoyaltyTransactionId(crypto.randomUUID());
  }

  static fromString(value: string): LoyaltyTransactionId {
    return new LoyaltyTransactionId(value);
  }

  toString(): string {
    return this.value;
  }
}
