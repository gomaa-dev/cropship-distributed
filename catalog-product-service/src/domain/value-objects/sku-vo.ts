// stock keeping unit vo
import { InvalidSkuException } from '../../domain/exceptions/product.exceptions';

export class SKU {
  private readonly value: string;

  private constructor(value: string) {
    this.value = value;
    this.validate();
  }

  static create(value: string): SKU {
    return new SKU(value);
  }

  static fromString(value: string): SKU {
    return new SKU(value);
  }

  private validate(): void {
    if (!this.value || this.value.trim().length === 0) {
      throw new InvalidSkuException({ message: 'SKU cannot be empty' });
    }

    if (this.value.length > 50) {
      throw new InvalidSkuException({ message: 'SKU cannot exceed 50 characters' });
    }

    // Business rule: SKU should be alphanumeric with hyphens/underscores
    const skuPattern = /^[A-Za-z0-9_-]+$/;
    if (!skuPattern.test(this.value)) {
      throw new InvalidSkuException({ message: 'SKU can only contain letters, numbers, hyphens, and underscores' });
    }
  }

  getValue(): string {
    return this.value;
  }

  toString(): string {
    return this.value;
  }

  equals(other: SKU): boolean {
    return this.value === other.value;
  }
}

