import { ValueObject } from '../../shared/domain/base/value-object.base';
import { ProductException } from '../exceptions/product.exceptions';

export interface SkuProps {
  value: string;
}

export class Sku extends ValueObject<SkuProps> {
  private constructor(props: SkuProps) {
    super(props);
    this.validateInvariants();
  }

  get value(): string {
    return this.props.value;
  }

  protected validateInvariants(): void {
    if (!this.props.value || this.props.value.trim().length === 0) {
      throw new ProductException('SKU cannot be empty.');
    }
  }

  public static create(value: string): Sku {
    return new Sku({ value });
  }

  public static rehydrate(value: string): Sku {
    return new Sku({ value });
  }
}
