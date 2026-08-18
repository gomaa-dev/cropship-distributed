import * as crypto from 'crypto';

export class CategoryId {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
    this.validate();
  }

  static create(): CategoryId {
    return new CategoryId(crypto.randomUUID());
  }

  static fromString(value: string): CategoryId {
    return new CategoryId(value);
  }

  private validate(): void {
    if (!this._value || this._value.trim().length === 0) {
      throw new Error('Category ID cannot be empty');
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

  equals(other: CategoryId): boolean {
    return this._value === other._value;
  }
}
