import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { LoyaltyTransactionId } from '../value-objects/loyality-transaction-id.vo';

export class LoyaltyTransaction {
  private constructor(
    private readonly id: LoyaltyTransactionId,
    private readonly customerId: CustomerId,
    private readonly points: number,
    private readonly reason: string,
    private readonly orderId: string | null,
    private readonly balanceAfter: number,
    private readonly createdAt: Date,
  ) {}

  static create(data: {
    customerId: CustomerId;
    points: number;
    reason: string;
    orderId?: string;
    balanceAfter: number;
  }): LoyaltyTransaction {
    return new LoyaltyTransaction(
      LoyaltyTransactionId.create(),
      data.customerId,
      data.points,
      data.reason,
      data.orderId || null,
      data.balanceAfter,
      new Date(),
    );
  }

  getId(): LoyaltyTransactionId {
    return this.id;
  }

  getPoints(): number {
    return this.points;
  }

  getReason(): string {
    return this.reason;
  }

  getBalanceAfter(): number {
    return this.balanceAfter;
  }

  toPersistence() {
    return {
      id: this.id.toString(),
      customerId: this.customerId.toString(),
      points: this.points,
      reason: this.reason,
      orderId: this.orderId,
      balanceAfter: this.balanceAfter,
      createdAt: this.createdAt,
    };
  }
}
