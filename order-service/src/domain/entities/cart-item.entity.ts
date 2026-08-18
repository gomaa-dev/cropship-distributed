// ================================================================
// CART ITEM ENTITY (Local Entity)
// ================================================================
import { Money } from '@shared/domain/value-object/money.vo';
import { ProductId } from '@product/domain/value-objects/product-id.vo';
import { CartItemId } from '@order/domain/value-objects/cart-item-id.vo';

import { InvalidQuantityException } from '../../domain/exceptions/cart.exceptions';
import { Quantity } from '../value-objects/quantity.vo';

export interface CartItemPersistenceProps {
  id: string;
  cartId: string;
  productId: string;
  productNameEn: string;
  productNameAr: string;
  unit: string;
  priceUnit: number;
  quantity: number;
  unitPrice: bigint;
  originalUnitPrice: bigint | null;
  subtotal: bigint;
  imageUrl: string | null;
  minQuantity: number;
  maxQuantity: number;
  stepQuantity: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItemProps {
  id: CartItemId;
  productId: ProductId;
  productNameEn: string;
  productNameAr: string;
  unit: string;
  priceUnit: number;
  quantity: Quantity;
  unitPrice: Money;
  originalUnitPrice: Money | null;
  imageUrl: string | null;
  minQuantity: number;
  maxQuantity: number;
  stepQuantity: number;
  createdAt: Date;
  updatedAt: Date;
}

export class CartItem {
  private constructor(private readonly _props: CartItemProps) {
    this.validateInvariants();
  }

  // ==================== FACTORY ====================

  static create(command: {
    productId: ProductId;
    productNameEn: string;
    productNameAr: string;
    unit: string;
    priceUnit: number;
    quantity: number;
    unitPrice: Money;
    originalUnitPrice?: Money | null;
    imageUrl?: string | null;
    minQuantity?: number;
    maxQuantity?: number;
    stepQuantity?: number;
  }): CartItem {
    return new CartItem({
      id: CartItemId.create(),
      productId: command.productId,
      productNameEn: command.productNameEn,
      productNameAr: command.productNameAr,
      unit: command.unit,
      priceUnit: command.priceUnit,
      quantity: Quantity.fromNumber(command.quantity),
      unitPrice: command.unitPrice,
      originalUnitPrice: command.originalUnitPrice ?? null,
      imageUrl: command.imageUrl ?? null,
      minQuantity: command.minQuantity ?? 0,
      maxQuantity: command.maxQuantity ?? 99000,
      stepQuantity: command.stepQuantity ?? 1000,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromPersistence(data: CartItemPersistenceProps): CartItem {
    return new CartItem({
      id: CartItemId.fromString(data.id),
      productId: ProductId.fromString(data.productId),
      productNameEn: data.productNameEn,
      productNameAr: data.productNameAr,
      unit: data.unit,
      priceUnit: data.priceUnit || 1,
      quantity: Quantity.fromNumber(data.quantity),
      unitPrice: Money.fromCents(data.unitPrice),
      originalUnitPrice: data.originalUnitPrice ? Money.fromCents(data.originalUnitPrice) : null,
      imageUrl: data.imageUrl,
      minQuantity: data.minQuantity,
      maxQuantity: data.maxQuantity,
      stepQuantity: data.stepQuantity,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    if (!this._props.quantity.isValidForCheckout()) {
      throw new InvalidQuantityException('Invalid quantity for cart item');
    }
  }

  // ==================== COMMANDS ====================
  updatePrice(newPrice: Money): void {
    this._props.unitPrice = newPrice;
    this.touch();
  }

  updateOriginalPrice(newOriginalPrice: Money | null): void {
    this._props.originalUnitPrice = newOriginalPrice;
    this.touch();
  }

  updateQuantity(newQuantity: Quantity): void {
    if (!newQuantity.isValidForCheckout()) {
      throw new InvalidQuantityException('Invalid quantity for cart item');
    }

    this._props.quantity = newQuantity;
    this.touch();
  }

  updateEnrichment(data: {
    imageUrl?: string | null;
    minQuantity?: number;
    maxQuantity?: number;
    stepQuantity?: number;
  }): void {
    if (data.imageUrl !== undefined) this._props.imageUrl = data.imageUrl;
    if (data.minQuantity !== undefined) this._props.minQuantity = data.minQuantity;
    if (data.maxQuantity !== undefined) this._props.maxQuantity = data.maxQuantity;
    if (data.stepQuantity !== undefined) this._props.stepQuantity = data.stepQuantity;
    this.touch();
  }

  // ==================== QUERIES ====================

  getId(): CartItemId {
    return this._props.id;
  }
  getProductId(): ProductId {
    return this._props.productId;
  }
  getProductNameEn(): string {
    return this._props.productNameEn;
  }
  getProductNameAr(): string {
    return this._props.productNameAr;
  }
  getUnit(): string {
    return this._props.unit;
  }
  getPriceUnit(): number {
    return this._props.priceUnit;
  }
  getQuantityValue(): number {
    return this._props.quantity.getValue();
  }
  getQuantity(): Quantity {
    return this._props.quantity;
  }
  getUnitPrice(): Money {
    return this._props.unitPrice;
  }
  getOriginalUnitPrice(): Money | null {
    return this._props.originalUnitPrice;
  }
  getUnitPriceCents(): bigint {
    return this._props.unitPrice.cents;
  }
  getOriginalUnitPriceCents(): bigint | null {
    return this._props.originalUnitPrice ? this._props.originalUnitPrice.cents : null;
  }
  getSubtotal(): Money {
    const quantity = this._props.quantity.getValue();
    const priceUnit = this._props.priceUnit || 1;
    return this._props.unitPrice.multiply(quantity / priceUnit);
  }
  getImageUrl(): string | null {
    return this._props.imageUrl;
  }
  getQuantityConstraints() {
    return {
      min: this._props.minQuantity,
      max: this._props.maxQuantity,
      step: this._props.stepQuantity,
    };
  }
  getCreatedAt(): Date {
    return this._props.createdAt;
  }
  getUpdatedAt(): Date {
    return this._props.updatedAt;
  }

  // ==================== PRIVATE HELPERS ====================

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  // ==================== PERSISTENCE ====================

  toPersistence(): CartItemPersistenceProps {
    return {
      id: this._props.id.toString(),
      cartId: '', // Will be set by aggregate
      productId: this._props.productId.toString(),
      productNameEn: this._props.productNameEn,
      productNameAr: this._props.productNameAr,
      unit: this._props.unit,
      priceUnit: this._props.priceUnit,
      quantity: this._props.quantity.getValue(),
      unitPrice: this._props.unitPrice.cents,
      originalUnitPrice: this._props.originalUnitPrice
        ? this._props.originalUnitPrice.cents
        : null,
      subtotal: this.getSubtotal().cents,
      imageUrl: this._props.imageUrl,
      minQuantity: this._props.minQuantity,
      maxQuantity: this._props.maxQuantity,
      stepQuantity: this._props.stepQuantity,
      createdAt: this._props.createdAt,
      updatedAt: this._props.updatedAt,
    };
  }
}


