import { InvalidPaymentTokenException } from '../../domain/exceptions/payment.exceptions';

export class PaymentToken {
  private constructor(private readonly value: string) {
    if (!value) throw new InvalidPaymentTokenException({ required: true });
  }

  static fromString(value: string): PaymentToken {
    return new PaymentToken(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: PaymentToken): boolean {
    return this.value === other.value;
  }
}

