import * as crypto from 'crypto';

// Add this at the top of your file
export class ProductId {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
    this.validate();
  }

  static create(): ProductId {
    return new ProductId(crypto.randomUUID());
  }

  static fromString(value: string): ProductId {
    return new ProductId(value);
  }

  private validate(): void {
    if (!this._value || this._value.trim().length === 0) {
      throw new Error('Product ID cannot be empty');
    }
  }

  get value(): string {
    return this._value;
  }

  getValue(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: ProductId): boolean {
    return this._value === other._value;
  }
}
