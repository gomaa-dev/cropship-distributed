import * as crypto from 'crypto';
import { InvalidOrderNumberException } from '../../domain/exceptions/order.exceptions';

export class OrderNumber {
  private constructor(private readonly value: string) {
    if (!value) throw new InvalidOrderNumberException({ empty: true });
  }

  static create(): OrderNumber {
    // Generate a CUID-like string starting with 'c'
    return new OrderNumber('c' + crypto.randomUUID().replace(/-/g, '').substring(0, 24));
  }

  static fromString(value: string): OrderNumber {
    return new OrderNumber(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: OrderNumber): boolean {
    return this.value === other.value;
  }
}
