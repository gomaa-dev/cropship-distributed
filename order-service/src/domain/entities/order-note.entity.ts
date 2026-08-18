import { v4 as uuidv4 } from 'uuid';
import { OrderDomainException } from '../exceptions/order.exceptions';

export class OrderNote {
  private constructor(
    public readonly id: string,
    public readonly text: string,
    public readonly createdAt: Date
  ) {
    this.validateInvariants();
  }

  public static create(text: string): OrderNote {
    return new OrderNote(uuidv4(), text, new Date());
  }

  public static rehydrate(id: string, text: string, createdAt: Date): OrderNote {
    return new OrderNote(id, text, createdAt);
  }

  private validateInvariants(): void {
    if (!this.text) {
      throw new OrderDomainException('Note text cannot be empty');
    }
  }
}
