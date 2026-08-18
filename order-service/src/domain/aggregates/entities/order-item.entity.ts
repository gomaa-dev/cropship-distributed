import { Money } from '@shared/domain/value-object/money.vo';
import { ProductId } from '@product/domain/value-objects/product-id.vo';
import { InvalidOrderItemQuantityException } from '../../domain/exceptions/order.exceptions';

export interface OrderItemProps {
  id: number;
  orderId: string;
  productId: ProductId;
  productNameEn: string;
  productNameAr: string;
  unit: string;
  priceUnit: number;
  quantity: number;
  unitPrice: Money;
  originalUnitPrice: Money | null;
  subtotal: Money;
}

export interface OrderItemPersistenceProps {
  id: number;
  orderId: string;
  productId: string;
  productName: string; // Legacy
  productNameEn: string;
  productNameAr: string;
  unit: string;
  priceUnit: number;
  quantity: number;
  unitPrice: bigint;
  originalUnitPrice: bigint | null;
  subtotal: bigint;
}

export class OrderItem {
  private constructor(private readonly _props: OrderItemProps) {
    this.validateInvariants();
  }

  static rehydrate(props: OrderItemProps): OrderItem {
    return new OrderItem(props);
  }

  static create(props: {
    orderId: string;
    productId: ProductId;
    productNameEn: string;
    productNameAr: string;
    unit: string;
    priceUnit: number;
    quantity: number;
    unitPrice: Money;
    originalUnitPrice: Money | null;
  }): OrderItem {
    return new OrderItem({
      id: 0, // DB will assign ID
      orderId: props.orderId,
      productId: props.productId,
      productNameEn: props.productNameEn,
      productNameAr: props.productNameAr,
      unit: props.unit,
      priceUnit: props.priceUnit,
      quantity: props.quantity,
      unitPrice: props.unitPrice,
      originalUnitPrice: props.originalUnitPrice,
      subtotal: props.unitPrice.multiply(props.quantity / (props.priceUnit || 1)),
    });
  }

  private validateInvariants(): void {
    if (this._props.quantity <= 0) throw new InvalidOrderItemQuantityException({ quantity: this._props.quantity });
  }

  get id(): number { return this._props.id; }
  get orderId(): string { return this._props.orderId; }
  get productId(): ProductId { return this._props.productId; }
  get productNameEn(): string { return this._props.productNameEn; }
  get productNameAr(): string { return this._props.productNameAr; }
  get unit(): string { return this._props.unit; }
  get priceUnit(): number { return this._props.priceUnit; }
  get quantity(): number { return this._props.quantity; }
  get unitPrice(): Money { return this._props.unitPrice; }
  get originalUnitPrice(): Money | null { return this._props.originalUnitPrice; }
  get subtotal(): Money { return this._props.subtotal; }

  toObject(): OrderItemProps {
    return { ...this._props };
  }

  toPersistence(): OrderItemPersistenceProps {
    return {
      id: this._props.id,
      orderId: this._props.orderId,
      productId: this._props.productId.toString(),
      productName: this._props.productNameEn, // Legacy fallback
      productNameEn: this._props.productNameEn,
      productNameAr: this._props.productNameAr,
      unit: this._props.unit,
      priceUnit: this._props.priceUnit,
      quantity: this._props.quantity,
      unitPrice: this._props.unitPrice.cents,
      originalUnitPrice: this._props.originalUnitPrice?.cents ?? null,
      subtotal: this._props.subtotal.cents,
    };
  }
}


