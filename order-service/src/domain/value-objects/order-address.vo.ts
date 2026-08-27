import { OrderDomainException, GeneralOrderException } from '../exceptions/order.exceptions';

export class OrderAddress {
  public readonly street: string;
  public readonly city: string;
  public readonly zipCode: string;
  public readonly country: string;

  constructor(props: { street: string; city: string; zipCode: string; country: string }) {
    this.street = props.street;
    this.city = props.city;
    this.zipCode = props.zipCode;
    this.country = props.country;
    this.validateInvariants();
  }

  public static create(street: string, city: string, zipCode: string, country: string): OrderAddress {
    return new OrderAddress({ street, city, zipCode, country });
  }

  private validateInvariants(): void {
    if (!this.street || !this.city || !this.zipCode || !this.country) {
      throw new GeneralOrderException({ message: 'All address fields must be provided' });
    }
  }
}
