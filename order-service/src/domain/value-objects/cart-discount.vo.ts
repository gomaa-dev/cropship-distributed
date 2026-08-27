import { OrderDomainException, GeneralOrderException } from '../exceptions/order.exceptions';

export class CartDiscount {
  private constructor(
    public readonly code: string,
    public readonly amount: number
  ) {
    this.validateInvariants();
  }

  public static create(code: string, amount: number): CartDiscount {
    return new CartDiscount(code, amount);
  }

  private validateInvariants(): void {
    if (this.amount <= 0) {
      throw new GeneralOrderException({ message: 'Discount amount must be greater than zero' });
    }
  }
}
