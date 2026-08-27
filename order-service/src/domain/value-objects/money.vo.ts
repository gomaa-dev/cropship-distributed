import { OrderDomainException, GeneralOrderException } from '../exceptions/order.exceptions';

export class Money {
  public readonly amount: number;
  public readonly currency: string;

  constructor(props: { amount: number; currency: string }) {
    this.amount = props.amount;
    this.currency = props.currency || 'USD';
    this.validateInvariants();
  }

  public static create(amount: number, currency: string = 'USD'): Money {
    return new Money({ amount, currency });
  }

  private validateInvariants(): void {
    if (this.amount < 0) {
      throw new GeneralOrderException({ message: 'Money amount cannot be negative' });
    }
  }
}
