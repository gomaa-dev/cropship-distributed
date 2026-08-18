import { DiscountType } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';

export class Discount {
  private constructor(
    private readonly _type: DiscountType,
    private readonly _value: number, // Percentage (e.g. 20 for 20%) or Cents
    private readonly _currency: string,
    private readonly _maxAmount: Money | null,
  ) {
    this.validate();
  }

  static percentage(value: number, maxAmount: Money | null = null): Discount {
    return new Discount(DiscountType.PERCENTAGE, value, 'EGP', maxAmount);
  }

  static fixedAmount(amount: Money): Discount {
    return new Discount(DiscountType.FIXED_AMOUNT, Number(amount.cents), amount.currency, null);
  }

  static freeShipping(): Discount {
    return new Discount(DiscountType.FREE_SHIPPING, 0, 'EGP', null);
  }

  static fromRaw(
    type: DiscountType,
    value: number,
    currency: string,
    maxAmountCents: bigint | null,
  ): Discount {
    return new Discount(
      type,
      value,
      currency,
      maxAmountCents !== null ? Money.fromCents(maxAmountCents, currency) : null,
    );
  }

  private validate(): void {
    if (this._type === DiscountType.PERCENTAGE) {
      if (this._value <= 0 || this._value > 10000) {
        throw new Error('Percentage discount must be between 0.01% and 100%');
      }
    } else if (this._type === DiscountType.FIXED_AMOUNT) {
      if (this._value <= 0) {
        throw new Error('Fixed amount discount must be greater than zero');
      }
    }
  }

  calculateDiscount(orderTotal: Money, deliveryFee?: Money): Money {
    let discountAmount: Money;

    switch (this._type) {
      case DiscountType.PERCENTAGE:
        discountAmount = orderTotal.multiply(this._value / 10000); // Scaled by 10000 for 2 decimal precision (e.g. 2000 = 20.00%)
        if (this._maxAmount && discountAmount.isGreaterThan(this._maxAmount)) {
          discountAmount = this._maxAmount;
        }
        break;
      case DiscountType.FIXED_AMOUNT:
        discountAmount = Money.fromCents(this._value, this._currency);
        if (discountAmount.isGreaterThan(orderTotal)) {
          discountAmount = orderTotal;
        }
        break;
      case DiscountType.FREE_SHIPPING:
        discountAmount = deliveryFee || Money.zero(orderTotal.currency);
        break;
      default:
        discountAmount = Money.zero(orderTotal.currency);
    }

    return discountAmount;
  }

  get type(): DiscountType {
    return this._type;
  }
  get value(): number {
    return this._value;
  }
  get currency(): string {
    return this._currency;
  }
  get maxAmount(): Money | null {
    return this._maxAmount;
  }
}
