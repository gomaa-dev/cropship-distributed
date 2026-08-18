import { v4 as uuidv4, validate as validateUuid } from 'uuid';
import { InvalidStockAlertIdException } from '../../domain/exceptions/search.exceptions';

export class StockAlertId {
  private constructor(private readonly _value: string) {}

  public static create(): StockAlertId {
    return new StockAlertId(uuidv4());
  }

  public static fromString(value: string): StockAlertId {
    if (!validateUuid(value)) {
      throw new InvalidStockAlertIdException({ id: value });
    }
    return new StockAlertId(value);
  }

  public get value(): string {
    return this._value;
  }

  public toString(): string {
    return this._value;
  }

  public equals(other: StockAlertId): boolean {
    return this._value === other._value;
  }
}

