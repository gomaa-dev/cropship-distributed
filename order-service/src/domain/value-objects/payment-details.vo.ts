import { OrderDomainException, GeneralOrderException } from '../exceptions/order.exceptions';

export class PaymentDetails {
  private constructor(
    public readonly method: string,
    public readonly transactionId: string,
    public readonly status: string
  ) {
    this.validateInvariants();
  }

  public static create(method: string, transactionId: string, status: string): PaymentDetails {
    return new PaymentDetails(method, transactionId, status);
  }

  private validateInvariants(): void {
    if (!this.method || !this.status) {
      throw new GeneralOrderException({ message: 'Payment method and status are required' });
    }
  }
}
