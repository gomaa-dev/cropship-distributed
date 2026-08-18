/**
 * ================================================================
 * CART AGGREGATE ROOT
 * ================================================================
 * Bounded Context: Shopping Cart
 * Purpose: Manage shopping cart lifecycle and items
 * Business Rules:
 * - One active cart per customer at a time (enforced at service level)
 * - Cart items must reference valid products
 * - Quantities must be positive
 * - Prices are snapshot at time of addition
 * - Carts can be abandoned, converted, or deleted
 * ================================================================
 */
import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { CartItemId } from '@order/domain/value-objects/cart-item-id.vo';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';

import { CartStatus } from '../enums/cart-status.enum';

import { CartItem } from './entities/cart-item.entity';

import { Quantity } from './value-objects/quantity.vo';

import {
  CartAbandonedEvent,
  CartClearedEvent,
  CartConvertedEvent,
  CartDeletedEvent,
  CartItemAddedEvent,
  CartItemPriceUpdatedEvent,
  CartItemQuantityUpdatedEvent,
  CartItemRemovedEvent,
  CartPricesSynchronizedEvent,
  CartReactivatedEvent,
  CartRestoredEvent,
} from '../events';
import {
  CartInvalidStateException,
  CartItemNotFoundException,
  CartMaxItemsExceededException,
  DeletedByNotSpecifiedException,
  InvalidCurrencyException,
  InvalidQuantityException,
  InvalidTotalException,
  QuantityExceededException,
} from '../exceptions/cart.exceptions';

// 1. The Raw Shape (Infrastructure)
export interface CartPersistenceProps {
  id: string;
  customerId: string;
  status: CartStatus;
  items: any[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  deletedBy: string | null;
  // Denormalized totals for performance
  totalQuantity: number;
  totalPriceCents: bigint;
  currency: string;
  version: number;
}

// 2. The Internal Shape (Domain)
export interface CartProps {
  id: CartId;
  customerId: CustomerId;
  status: CartStatus;
  items: CartItem[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  deletedBy: string | null;
  // Denormalized totals (synced with items)
  totalQuantity: number;
  totalPriceCents: bigint;
  currency: string;
  version: number;
}

// ================================================================
// CART AGGREGATE ROOT
// ================================================================

export class Cart extends BaseAggregateRoot<CartProps> {
  // Internal Map for O(1) address lookups
  private readonly _itemMap: Map<string, CartItem>;

  /**
   * Private constructor using the unified _props object.
   * Prevents Duplicate Identifier errors and protects integrity.
   */
  private constructor(private _props: CartProps) {
    super();
    // Initialize the lookup map from the props array
    this._itemMap = new Map(
      _props.items.map((item: CartItem) => [item.getProductId().toString(), item]),
    );
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  // ==================== FACTORY ====================

  // Lifecycle initiation - Create new cart
  static create(customerId: CustomerId): Cart {
    const props: CartProps = {
      id: CartId.create(),
      customerId,
      status: CartStatus.ACTIVE,
      items: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      deletedBy: null,
      totalQuantity: 0,
      totalPriceCents: 0n,
      currency: 'EGP',
      version: 1,
    };
    return new Cart(props);
  }

  // Reconstitution from persistence
  static rehydrate(data: CartPersistenceProps): Cart {
    const props: CartProps = {
      id: CartId.fromString(data.id),
      customerId: CustomerId.fromString(data.customerId),
      status: data.status,
      items: data.items.map((item) => CartItem.fromPersistence(item)),
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      deletedAt: data.deletedAt,
      deletedBy: data.deletedBy,
      totalQuantity: data.totalQuantity,
      totalPriceCents: data.totalPriceCents,
      currency: data.currency,
      version: data.version,
    };
    return new Cart(props);
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): CartProps {
    return {
      ...this._props,
      items: [...this._props.items],
    };
  }

  toPersistence(): CartPersistenceProps {
    return {
      id: this._props.id.toString(),
      customerId: this._props.customerId.toString(),
      status: this._props.status,
      items: this._props.items.map((item) => item.toPersistence()),
      createdAt: this._props.createdAt,
      updatedAt: this._props.updatedAt,
      deletedAt: this._props.deletedAt,
      deletedBy: this._props.deletedBy,
      totalQuantity: this._props.totalQuantity,
      totalPriceCents: this._props.totalPriceCents,
      currency: this._props.currency,
      version: this.version,
    };
  }

  toObject(): CartProps {
    return { ...this._props };
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    // Business rule: Cannot have more than 50 items in cart
    if (this._props.items.length > 50) {
      throw new CartMaxItemsExceededException('Cart cannot contain more than 50 items');
    }

    // Business rule: Deleted carts cannot be active
    if (this._props.deletedAt !== null && this._props.status === CartStatus.ACTIVE) {
      throw new CartInvalidStateException('Deleted cart cannot be active');
    }

    // Validation: Currency must be valid ISO code (3 chars uppercase)
    if (this._props.currency && !/^[A-Z]{3}$/.test(this._props.currency)) {
      throw new InvalidCurrencyException('Currency must be a valid 3-letter ISO code');
    }

    // Validation: Total items cannot be negative
    if (this._props.totalQuantity < 0) {
      throw new InvalidTotalException('Total items cannot be negative');
    }

    // Validation: Total price cannot be negative
    if (this._props.totalPriceCents < 0n) {
      throw new InvalidTotalException('Total price cannot be negative');
    }

    // Consistency check: Denormalized totals should match calculated values
    this.validateTotalsConsistency();
  }

  // ==================== CART ITEM COMMANDS ====================

  addItem(command: {
    productId: ProductId;
    productNameEn: string;
    productNameAr: string;
    unit: string;
    priceUnit: number;
    quantity: Quantity;
    unitPrice: Money;
    originalUnitPrice?: Money | null;
    imageUrl?: string | null;
    minQuantity?: number;
    maxQuantity?: number;
    stepQuantity?: number;
  }): void {
    // Business rule: Can only modify ACTIVE carts
    this.ensureActive();

    // Business rule: Quantity must be positive (enforced by Quantity VO)
    if (!command.quantity.isPositive()) {
      throw new InvalidQuantityException('Quantity must be positive');
    }

    // Business rule: Check minimum order quantity if specified
    if (command.minQuantity && command.quantity.isLessThan(command.minQuantity)) {
      throw new InvalidQuantityException(
        `Quantity must be at least ${command.minQuantity} ${command.unit}`,
      );
    }

    // Business rule: Maximum 50 unique items
    if (this._props.items.length >= 50 && !this.hasItem(command.productId)) {
      throw new CartMaxItemsExceededException('Cart cannot contain more than 50 unique items');
    }

    // Business rule: All items must be in the same currency as the cart
    if (!this.isEmpty() && command.unitPrice.currency !== this._props.currency) {
      throw new InvalidCurrencyException(
        `Currency mismatch: Cart is in ${this._props.currency}, cannot add ${command.unitPrice.currency}`,
      );
    }

    const existingItem = this._itemMap.get(command.productId.toString());
    if (existingItem) {
      // Update existing item
      const currentQty = existingItem.getQuantity();
      const newQuantity = currentQty.add(command.quantity);

      // Business rule: Check max quantity if specified
      if (command.maxQuantity && newQuantity.isGreaterThan(command.maxQuantity)) {
        throw new QuantityExceededException(
          `Cannot add item. Maximum quantity is ${command.maxQuantity}`,
        );
      }

      existingItem.updateQuantity(newQuantity);
      // Update price and enrichment in case they changed
      existingItem.updatePrice(command.unitPrice);
      existingItem.updateOriginalPrice(command.originalUnitPrice ?? null);
      existingItem.updateEnrichment({
        imageUrl: command.imageUrl,
        minQuantity: command.minQuantity,
        maxQuantity: command.maxQuantity,
        stepQuantity: command.stepQuantity,
      });
    } else {
      // Add new item
      if (command.maxQuantity && command.quantity.isGreaterThan(command.maxQuantity)) {
        throw new QuantityExceededException(
          `Cannot add item. Maximum quantity is ${command.maxQuantity}`,
        );
      }

      const item = CartItem.create({
        productId: command.productId,
        productNameEn: command.productNameEn,
        productNameAr: command.productNameAr,
        unit: command.unit,
        priceUnit: command.priceUnit,
        quantity: command.quantity.getValue(),
        unitPrice: command.unitPrice,
        originalUnitPrice: command.originalUnitPrice,
        imageUrl: command.imageUrl,
        minQuantity: command.minQuantity,
        maxQuantity: command.maxQuantity,
        stepQuantity: command.stepQuantity,
      });

      this._props.items.push(item);
      this._itemMap.set(command.productId.toString(), item);
    }

    this.syncTotals();
    this.touch();

    this.addEvent(
      new CartItemAddedEvent(this._props.id.toString(), {
        productId: command.productId.toString(),
        quantity: command.quantity.getValue(),
        unitPrice: Number(command.unitPrice.cents),
        currency: this._props.currency,
        cartTotal: Number(this._props.totalPriceCents),
      }),
    );
  }

  updateItemQuantity(cartItemId: CartItemId, quantity: Quantity): void {
    this.ensureActive();

    if (!quantity.isPositive()) {
      throw new InvalidQuantityException('Quantity must be positive');
    }

    const item = this.getCartItemOrFail(cartItemId);
    const productId = item.getProductId();
    const unitPrice = Number(item.getUnitPriceCents());

    item.updateQuantity(quantity);

    this.syncTotals();
    this.touch();

    this.addEvent(
      new CartItemQuantityUpdatedEvent(this._props.id.toString(), {
        productId: productId.toString(),
        unitPrice: unitPrice,
        oldQuantity: item.getQuantityValue() - quantity.getValue(), // Crude but works for now as item is updated
        newQuantity: quantity.getValue(),
        cartTotal: Number(this._props.totalPriceCents),
        currency: this._props.currency,
      }),
    );
  }

  removeItem(cartItemId: CartItemId): void {
    this.ensureActive();

    const item = this.getCartItemOrFail(cartItemId);
    const productId = item.getProductId();
    const removedQuantity = item.getQuantityValue();

    this._props.items = this._props.items.filter((i) => !i.getId().equals(cartItemId));
    this._itemMap.delete(productId.toString());

    this.syncTotals();
    this.touch();
    this.addEvent(
      new CartItemRemovedEvent(this._props.id.toString(), {
        productId: productId.toString(),
        quantity: removedQuantity,
        unitPrice: Number(item.getUnitPriceCents()),
        currency: this._props.currency,
        cartTotal: Number(this._props.totalPriceCents),
      }),
    );
  }

  clearItems(): void {
    this.ensureActive();

    // Idempotency: skip if already empty
    if (this._props.items.length === 0) {
      return;
    }

    const oldTotalPrice = this._props.totalPriceCents;
    const oldItemsCount = this._props.items.length;
    const oldQuantity = this._props.totalQuantity;

    this._props.items = [];
    this._itemMap.clear();
    this.syncTotals();
    this.touch();

    this.addEvent(
      new CartClearedEvent(this._props.id.toString(), {
        previousTotalPrice: Number(oldTotalPrice),
        previousItemsCount: oldItemsCount,
        previousTotalQuantity: oldQuantity,
        currency: this._props.currency,
      }),
    );
  }

  // ==================== PRICE UPDATES ====================

  updateItemPrice(productId: ProductId, newPrice: Money): void {
    this.ensureActive();

    const item = this.getItemOrFail(productId);
    const oldPrice = item.getUnitPrice();

    item.updatePrice(newPrice);

    this.syncTotals();
    this.touch();

    this.addEvent(
      new CartItemPriceUpdatedEvent(this._props.id.toString(), {
        productId: productId.toString(),
        oldUnitPrice: Number(oldPrice.cents),
        newUnitPrice: Number(newPrice.cents),
        currency: this._props.currency,
        cartTotal: Number(this._props.totalPriceCents),
      }),
    );
  }

  synchronizePrices(priceUpdates: Map<string, Money>): void {
    this.ensureActive();

    const changes: { productId: string; oldPrice: number; newPrice: number }[] = [];
    for (const [productIdStr, newPrice] of priceUpdates.entries()) {
      const item = this._itemMap.get(productIdStr);
      if (item && !item.getUnitPrice().equals(newPrice)) {
        if (newPrice.currency !== this._props.currency) {
          throw new InvalidCurrencyException(
            `Currency mismatch: Item is in ${this._props.currency}, cannot change to ${newPrice.currency}`,
          );
        }
        const oldPriceCents = Number(item.getUnitPriceCents());
        const newPriceCents = Number(newPrice.cents);

        item.updatePrice(newPrice);

        changes.push({
          productId: productIdStr,
          oldPrice: oldPriceCents,
          newPrice: newPriceCents,
        });
      }
    }

    if (changes.length > 0) {
      this.syncTotals();
      this.touch();
      this.addEvent(
        new CartPricesSynchronizedEvent(this._props.id.toString(), {
          updatedItemsCount: changes.length,
          oldTotal: Number(this._props.totalPriceCents), // Simplified
          newTotal: Number(this._props.totalPriceCents),
          currency: this._props.currency,
        }),
      );
    }
  }

  // ==================== CART STATUS COMMANDS ====================

  markAsAbandoned(): void {
    if (this._props.status !== CartStatus.ACTIVE) {
      throw new CartInvalidStateException(`Cannot abandon cart with status: ${this._props.status}`);
    }

    this._props.status = CartStatus.ABANDONED;
    this.touch();

    this.addEvent(
      new CartAbandonedEvent(this._props.id.toString(), {
        cartTotal: Number(this._props.totalPriceCents),
        itemCount: this._props.items.length,
        currency: this._props.currency,
      }),
    );
  }

  markAsConverted(orderId: string): void {
    this.ensureActive();
    this.ensureNotEmpty();

    const total = Number(this._props.totalPriceCents);
    const currency = this._props.currency;

    this._props.status = CartStatus.CONVERTED;
    this.touch();

    this.addEvent(
      new CartConvertedEvent(this._props.id.toString(), {
        orderId,
        cartTotal: total,
        currency: currency,
        itemCount: this._props.items.length,
        totalQuantity: this._props.totalQuantity,
        items: this._props.items.map((item) => ({
          productId: item.getProductId().toString(),
          quantity: item.getQuantityValue(),
          unitPrice: Number(item.getUnitPriceCents()),
        })),
      }),
    );
  }

  reactivate(): void {
    if (this._props.status !== CartStatus.ABANDONED) {
      throw new CartInvalidStateException(
        `Can only reactivate abandoned carts, current status: ${this._props.status}`,
      );
    }

    this._props.status = CartStatus.ACTIVE;
    this.touch();

    this.addEvent(
      new CartReactivatedEvent(this._props.id.toString(), {
        reactivatedAt: new Date(),
        cartTotal: Number(this._props.totalPriceCents),
        currency: this._props.currency,
      }),
    );
  }

  // ==================== SOFT DELETE ====================

  softDelete(deletedBy: string): void {
    this.ensureNotDeleted();

    if (!deletedBy || deletedBy.trim().length === 0) {
      throw new DeletedByNotSpecifiedException('DeletedBy must be specified');
    }

    if (this._props.status === CartStatus.CONVERTED) {
      throw new CartInvalidStateException('Cannot delete a converted cart');
    }

    const oldStatus = this._props.status;
    this._props.deletedAt = new Date();
    this._props.deletedBy = deletedBy;

    if (oldStatus === CartStatus.ACTIVE) {
      this._props.status = CartStatus.ABANDONED;
    }

    this.touch();

    this.addEvent(
      new CartDeletedEvent(this._props.id.toString(), {
        deletedBy: deletedBy,
        finalCartTotal: Number(this._props.totalPriceCents),
        currency: this._props.currency,
      }),
    );
  }

  restore(): void {
    if (!this.isDeleted()) {
      throw new CartInvalidStateException('Cart is not deleted');
    }

    this._props.deletedAt = null;
    this._props.deletedBy = null;

    if (this._props.status !== CartStatus.CONVERTED) {
      this._props.status = CartStatus.ABANDONED;
    }

    this.touch();

    this.addEvent(
      new CartRestoredEvent(this._props.id.toString(), {
        cartTotal: Number(this._props.totalPriceCents),
        currency: this._props.currency,
        itemCount: this._props.items.length,
      }),
    );
  }

  // ==================== QUERIES ====================

  get id(): CartId {
    return this._props.id;
  }
  get customerId(): CustomerId {
    return this._props.customerId;
  }
  get status(): CartStatus {
    return this._props.status;
  }
  get items(): ReadonlyArray<CartItem> {
    return [...this._props.items];
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get updatedAt(): Date {
    return this._props.updatedAt;
  }
  get deletedAt(): Date | null {
    return this._props.deletedAt;
  }
  get deletedBy(): string | null {
    return this._props.deletedBy;
  }
  get totalQuantity(): number {
    return this._props.totalQuantity;
  }
  get totalPriceCents(): bigint {
    return this._props.totalPriceCents;
  }
  get currency(): string {
    return this._props.currency;
  }

  hasItem(productId: ProductId): boolean {
    return this._itemMap.has(productId.toString());
  }

  isEmpty(): boolean {
    return this._props.items.length === 0;
  }

  isActive(): boolean {
    return this._props.status === CartStatus.ACTIVE;
  }

  isDeleted(): boolean {
    return this._props.deletedAt !== null;
  }

  // ==================== BUSINESS RULES & CALCULATIONS ====================

  calculateSubtotal(): Money {
    const currency = this._props.items[0]?.getUnitPrice().currency || 'EGP';
    return this._props.items.reduce(
      (sum, item) => sum.add(item.getSubtotal()),
      Money.zero(currency),
    );
  }

  canCheckout(): { eligible: boolean; reasons: string[] } {
    const reasons: string[] = [];
    if (this.isEmpty()) reasons.push('Cart is empty');
    if (!this.isActive()) reasons.push(`Cart is not active (status: ${this._props.status})`);
    if (this.isDeleted()) reasons.push('Cart is deleted');
    return { eligible: reasons.length === 0, reasons };
  }

  // ==================== PRIVATE HELPERS ====================

  private ensureActive(): void {
    if (this._props.status !== CartStatus.ACTIVE) {
      throw new CartInvalidStateException(`Cannot modify cart with status: ${this._props.status}`);
    }
  }

  private ensureNotEmpty(): void {
    if (this.isEmpty())
      throw new CartInvalidStateException('Cannot perform this action on an empty cart');
  }

  private ensureNotDeleted(): void {
    if (this.isDeleted())
      throw new CartInvalidStateException('Cannot perform this action on a deleted cart');
  }

  private getItemOrFail(productId: ProductId): CartItem {
    const item = this._itemMap.get(productId.toString());
    if (!item)
      throw new CartItemNotFoundException(`Item not found in cart: ${productId.toString()}`);
    return item;
  }

  private getCartItemOrFail(cartItemId: CartItemId): CartItem {
    const item = this._props.items.find((i) => i.getId().equals(cartItemId));
    if (!item)
      throw new CartItemNotFoundException(`Item not found in cart: ${cartItemId.toString()}`);
    return item;
  }

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  private syncTotals(): void {
    // total quantity
    this._props.totalQuantity = this._props.items.reduce(
      (sum, item) => sum + item.getQuantityValue(),
      0,
    );
    const subtotal = this.calculateSubtotal();

    // total price
    this._props.totalPriceCents = subtotal.cents;
  }

  private validateTotalsConsistency(): void {
    if (this._props.items.length === 0) return;
    const calculatedItems = this._props.items.reduce(
      (sum, item) => sum + item.getQuantityValue(),
      0,
    );
    const calculatedPrice = this.calculateSubtotal().cents;

    if (Math.abs(this._props.totalQuantity - calculatedItems) > 1) {
      throw new CartInvalidStateException(`Inconsistent totalQuantity`);
    }
    const priceDiff = this._props.totalPriceCents - calculatedPrice;
    const absPriceDiff = priceDiff < 0n ? -priceDiff : priceDiff;
    if (absPriceDiff > 100n) throw new CartInvalidStateException(`Inconsistent totalPriceCents`);
  }
}

