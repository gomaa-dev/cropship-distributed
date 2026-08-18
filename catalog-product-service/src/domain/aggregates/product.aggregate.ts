/**
 * ================================================================
 * PRODUCT AGGREGATE ROOT
 * ================================================================
 * Bounded Context: Product Catalog & Inventory
 * Purpose: Manage product lifecycle, pricing, inventory, and reviews
 * Business Rules:
 * - Stock levels must be non-negative
 * - Prices must be positive
 * - SKU must be unique (enforced at repo level)
 * - Inventory changes are logged for audit
 * - Reviews affect product rating
 * - Soft delete support for products
 * ================================================================
 */
import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { Money } from '@shared/domain/value-object/money.vo';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';

import { DiscountType, InventoryChangeReason } from '@shared/domain/enums';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { ProductSpecifications, ProductSpecificationsSchema } from '@shared/domain/types/product-specifications.type';

import { ImageData, ProductImages } from './value-objects/product-images.vo';
import { ProductDiscount } from './value-objects/product-discount.vo';
import { ProductTags } from './value-objects/product-tags.vo';
import { Rating } from './value-objects/rating.vo';
import { SKU } from './value-objects/sku-vo';
import { StockLevel } from './value-objects/stock-level.vo';

import { CreateProductCommand } from '../../application/commands/create-product.command';
import {
  LowStockWarningEvent,
  ProductActivatedEvent,
  ProductBackInStockEvent,
  ProductCategoryUpdatedEvent,
  ProductDeactivatedEvent,
  ProductDeletedEvent,
  ProductDescriptionUpdatedEvent,
  ProductDiscountUpdatedEvent,
  ProductFeaturedEvent,
  ProductNameUpdatedEvent,
  ProductOutOfStockEvent,
  ProductPriceUpdatedEvent,
  ProductRestoredEvent,
  ProductReviewAddedEvent,
  ProductReviewRemovedEvent,
  ProductReviewUpdatedEvent,
  ProductSKUUpdatedEvent,
  ProductSeasonalStatusChangedEvent,
  ProductSpecificationsUpdatedEvent,
  StockAddedEvent,
  StockLevelUpdatedEvent,
  StockLowWarningEvent,
  StockLowWarningPayload,
  StockRemovedEvent,
  StockReservationReleasedEvent,
  StockReservedEvent,
} from '../events';
import {
  CreatedByRequiredException,
  InsufficientStockException,
  InvalidDiscountPercentageException,
  InvalidProductDeletionStateException,
  InvalidProductNameException,
  InvalidProductPriceException,
  InvalidProductTagException,
  InvalidQuantityRuleException,
  InvalidStockLevelException,
  PriceChangeExceededLimitException,
  ProductMissingRatingException,
  ProductNotActiveException,
  ProductUnitNotSpecifiedException,
} from '../exceptions/product.exceptions';

/**
 * Interface defining the internal state of the Product.
 * This is used for both Creation and Rehydration.
 */
export interface ProductProps {
  id: ProductId;
  sku: SKU | null;
  slug: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string | null;
  descriptionAr: string | null;
  unit: string;
  price: Money;
  priceUnit: number;
  supplierId: SupplierId;
  stockLevel: StockLevel;
  minOrderQty: number;
  maxOrderQty: number;
  orderStep: number;
  defaultOrderQty: number;
  seasonalFlag: boolean;
  isActive: boolean;
  isFeatured: boolean;
  specifications: ProductSpecifications | null;
  categoryId: string | null;
  images: ProductImages | null;
  tags: ProductTags;
  rating: Rating;
  totalReviews: number;

  // Discount support
  discountType: DiscountType | null;
  discountValue: bigint | null;
  discountStartsAt: Date | null;
  discountEndsAt: Date | null;

  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
}

// ================================================================
// PRODUCT AGGREGATE ROOT
// ================================================================

export class Product extends BaseAggregateRoot<ProductProps> {
  /**
   * Private constructor using the unified _props object.
   * Prevents Duplicate Identifier errors and protects integrity.
   */
  private constructor(private readonly _props: ProductProps) {
    super();
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): ProductProps {
    return {
      ...this._props,
    };
  }

  // ==================== FACTORY ====================

  /**
   * Factory method for creating a NEW Product aggregate.
   * @param command - The data required to create a product
   */
  static create(command: CreateProductCommand): Product {
    const props: ProductProps = {
      id: ProductId.create(),
      sku: command.sku ? SKU.create(command.sku) : null,
      slug: command.slug ?? '',
      nameEn: command.nameEn.trim(),
      nameAr: command.nameAr.trim(),
      descriptionEn: command.descriptionEn?.trim() ?? null,
      descriptionAr: command.descriptionAr?.trim() ?? null,
      unit: command.unit.trim(),
      price: Money.fromCents(command.price),
      priceUnit: command.priceUnit || 1,
      supplierId: SupplierId.fromString(command.supplierId),
      stockLevel: StockLevel.create({
        current: command.initialStock || 0,
        min: command.minStock || 0,
        max: command.maxStock || null,
      }),
      minOrderQty: command.minOrderQty ?? 1,
      maxOrderQty: command.maxOrderQty ?? 99,
      orderStep: command.orderStep ?? 1,
      defaultOrderQty: command.defaultOrderQty ?? 1,
      seasonalFlag: false,
      isActive: true,
      isFeatured: false,
      specifications: command.specifications ? ProductSpecificationsSchema.parse(command.specifications) : null,
      images: command.images ? ProductImages.fromCommand([...command.images]) : null,
      categoryId: command.categoryId || null,
      tags: command.tags ? ProductTags.fromArray([...command.tags]) : ProductTags.empty(),
      rating: Rating.unrated(),
      totalReviews: 0,
      discountType: null,
      discountValue: null,
      discountStartsAt: null,
      discountEndsAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      version: 1,
    };

    const product = new Product(props);
    return product;
  }

  /**
   * Rehydrates a Product aggregate from props.
   * Internal use only (Infrastructure layer mappers).
   */
  static rehydrate(props: ProductProps): Product {
    const product = new Product(props);
    product.hydrateVersion(props.version);
    return product;
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    if (!this._props.nameEn || this._props.nameEn.trim().length === 0) {
      throw new InvalidProductNameException();
    }

    if (this._props.nameEn.length > 200) {
      throw new InvalidProductNameException({ maxLength: 200 });
    }

    if (!this._props.nameAr || this._props.nameAr.trim().length === 0) {
      throw new InvalidProductNameException();
    }

    if (this._props.nameAr.length > 200) {
      throw new InvalidProductNameException({ maxLength: 200 });
    }

    if (this._props.price.cents <= 0n) {
      throw new InvalidProductPriceException();
    }

    if (this._props.totalReviews > 0 && this._props.rating.isUnrated()) {
      throw new ProductMissingRatingException();
    }

    if (!this._props.unit || this._props.unit.trim().length === 0) {
      throw new ProductUnitNotSpecifiedException();
    }

    // --- QUANTITY RULES ---
    if (this._props.minOrderQty <= 0) {
      throw new InvalidQuantityRuleException();
    }

    if (this._props.maxOrderQty < this._props.minOrderQty) {
      throw new InvalidQuantityRuleException({ minOrderQty: this._props.minOrderQty });
    }

    if (this._props.orderStep <= 0) {
      throw new InvalidQuantityRuleException();
    }

    if (this._props.defaultOrderQty < this._props.minOrderQty || this._props.defaultOrderQty > this._props.maxOrderQty) {
      throw new InvalidQuantityRuleException({ min: this._props.minOrderQty, max: this._props.maxOrderQty });
    }
  }

  // ==================== BASIC INFO COMMANDS ====================

  updateName(nameEn: string, nameAr: string): void {
    const trimmedEn = nameEn.trim();
    const trimmedAr = nameAr.trim();

    if (trimmedEn === this._props.nameEn && trimmedAr === this._props.nameAr) {
      return;
    }

    if (!trimmedEn || trimmedEn.length === 0) {
      throw new InvalidProductNameException();
    }

    if (trimmedEn.length > 200) {
      throw new InvalidProductNameException({ maxLength: 200 });
    }

    if (!trimmedAr || trimmedAr.length === 0) {
      throw new InvalidProductNameException();
    }

    if (trimmedAr.length > 200) {
      throw new InvalidProductNameException({ maxLength: 200 });
    }

    const oldNameEn = this._props.nameEn;
    const oldNameAr = this._props.nameAr;
    this._props.nameEn = trimmedEn;
    this._props.nameAr = trimmedAr;
    this.touch();

    this.addEvent(
      new ProductNameUpdatedEvent(
        this.id.toString(),
        {
          oldNameEn,
          newNameEn: this._props.nameEn,
          oldNameAr,
          newNameAr: this._props.nameAr,
        }
      ),
    );
  }

  updateDescription(descriptionEn: string, descriptionAr: string) {
    const normalizedEn = descriptionEn.trim();
    const normalizedAr = descriptionAr.trim();

    const hasChanged =
      (this._props.descriptionEn ?? '') !== normalizedEn ||
      (this._props.descriptionAr ?? '') !== normalizedAr;

    if (!hasChanged) return;

    const oldDescriptionEn = this._props.descriptionEn;
    const oldDescriptionAr = this._props.descriptionAr;
    this._props.descriptionEn = normalizedEn || null;
    this._props.descriptionAr = normalizedAr || null;
    this.touch();

    this.addEvent(
      new ProductDescriptionUpdatedEvent(
        this.id.toString(),
        {
          oldDescriptionEn: oldDescriptionEn ?? null,
          newDescriptionEn: normalizedEn || null,
          oldDescriptionAr: oldDescriptionAr ?? null,
          newDescriptionAr: normalizedAr || null,
        }
      ),
    );
  }

  updateSKU(newSku: SKU): void {
    if (this._props.sku && newSku.equals(this._props.sku)) {
      return;
    }

    const oldSkuValue = this._props.sku?.getValue();
    this._props.sku = newSku;
    this.touch();

    this.addEvent(
      new ProductSKUUpdatedEvent(
        this.id.toString(),
        {
          oldSku: oldSkuValue || '',
          newSku: newSku.getValue(),
        }
      ),
    );
  }

  updateCategory(categoryId: string | null): void {
    if (this._props.categoryId === categoryId) return;

    const oldCategoryId = this._props.categoryId;
    this._props.categoryId = categoryId;
    this.touch();

    this.addEvent(
      new ProductCategoryUpdatedEvent(
        this.id.toString(),
        {
          oldCategory: oldCategoryId || '',
          newCategory: categoryId || '',
        }
      ),
    );
  }

  updateSpecifications(specifications: ProductSpecifications | null): void {
    const validated = specifications ? ProductSpecificationsSchema.parse(specifications) : null;
    
    // Check for changes (deep comparison might be needed for JSON, but this is a reasonable start)
    if (JSON.stringify(this._props.specifications) === JSON.stringify(validated)) {
      return;
    }

    const oldSpecifications = this._props.specifications;
    this._props.specifications = validated;
    this.touch();

    this.addEvent(
      new ProductSpecificationsUpdatedEvent(
        this.id.toString(),
        {
          oldSpecifications,
          newSpecifications: validated,
        }
      ),
    );
  }

  // ==================== PRICING COMMANDS ====================

  updatePrice(newPrice: number | undefined, newPriceUnit: number | undefined, changedBy: string): void {
    if (!changedBy.trim()) {
      throw new CreatedByRequiredException();
    }

    const currentCents = Number(this._props.price.cents);
    const currentPriceUnit = this._props.priceUnit;

    const newPriceCents = newPrice !== undefined 
      ? Number(Money.fromCents(newPrice).cents) 
      : currentCents;
    
    const finalPriceUnit = newPriceUnit !== undefined ? newPriceUnit : currentPriceUnit;

    if (newPriceCents <= 0) {
      throw new InvalidProductPriceException();
    }

    if (finalPriceUnit <= 0) {
      throw new InvalidProductPriceException();
    }

    if (newPriceCents === currentCents && finalPriceUnit === currentPriceUnit) {
      return;
    }

    // Only validate percentage change if price itself changed
    if (newPriceCents !== currentCents) {
      const changePercentage = Math.abs(((newPriceCents - currentCents) / currentCents) * 100);
      if (changePercentage > 200) {
        throw new PriceChangeExceededLimitException({ percentage: changePercentage });
      }
    }

    const oldCents = currentCents;
    const oldPriceUnit = currentPriceUnit;

    if (newPrice !== undefined) {
      this._props.price = Money.fromCents(newPrice);
    }
    this._props.priceUnit = finalPriceUnit;
    
    this.touch();

    this.addEvent(
      new ProductPriceUpdatedEvent(
        this.id.toString(),
        {
          oldPrice: Number(oldCents),
          newPrice: Number(newPriceCents),
          oldPriceUnit: oldPriceUnit,
          newPriceUnit: finalPriceUnit,
          changedBy,
        }
      ),
    );
  }

  applyDiscount(discountPercentage: number): Money {
    if (discountPercentage < 0 || discountPercentage > 100) {
      throw new InvalidDiscountPercentageException({ value: discountPercentage });
    }


    const discountAmount = this._props.price.percentage(discountPercentage);
    return this._props.price.subtract(discountAmount);
  }

  setDiscount(
    type: DiscountType,
    value: bigint,
    startsAt: Date | null,
    endsAt: Date | null,
    adminId?: string
  ): void {
    this.ensureActive();

    this._props.discountType = type;
    this._props.discountValue = value;
    this._props.discountStartsAt = startsAt;
    this._props.discountEndsAt = endsAt;

    this.touch();

    this.addEvent(
      new ProductDiscountUpdatedEvent(
        this.id.toString(),
        {
          discountType: type,
          discountValue: Number(value),
          discountStartsAt: startsAt,
          discountEndsAt: endsAt,
        },
        { userId: adminId }
      ),
    );
  }

  removeDiscount(adminId?: string): void {
    this.ensureActive();

    if (this._props.discountType === null && this._props.discountValue === null) {
      return;
    }

    this._props.discountType = null;
    this._props.discountValue = null;
    this._props.discountStartsAt = null;
    this._props.discountEndsAt = null;

    this.touch();

    this.addEvent(
      new ProductDiscountUpdatedEvent(
        this.id.toString(),
        {
          discountType: null,
          discountValue: null,
          discountStartsAt: null,
          discountEndsAt: null,
        },
        { userId: adminId }
      ),
    );
  }

  // ==================== INVENTORY COMMANDS ====================

  addStock(
    quantity: number,
    reason: InventoryChangeReason,
    createdBy: string,
    notes?: string,
  ): void {
    this.ensureActive();
    const actor = createdBy.trim();
    if (!actor) throw new CreatedByRequiredException();
    if (quantity <= 0) throw new InvalidStockLevelException({ quantity });

    const oldLevel = Number(this._props.stockLevel.getCurrent());
    this._props.stockLevel = this._props.stockLevel.add(quantity);
    const newLevel = Number(this._props.stockLevel.getCurrent());
    const normalizedNotes = notes?.trim() || null;

    this.touch();

    this.addEvent(
      new StockAddedEvent(
        this.id.toString(),
        {
          change: quantity,
          oldStockLevel: oldLevel,
          newStockLevel: newLevel,
          reason,
          createdBy: actor,
          notes: normalizedNotes || undefined,
        }
      ),
    );
  }

  removeStock(
    quantity: number,
    reason: InventoryChangeReason,
    createdBy: string,
    orderId?: string,
    notes?: string,
  ): void {
    this.ensureActive();

    const actor = createdBy.trim();
    if (!actor) throw new CreatedByRequiredException();
    if (quantity <= 0) throw new InvalidStockLevelException({ quantity });

    if (!this._props.stockLevel.canRemove(quantity)) {
      throw new InsufficientStockException({ 
        available: this._props.stockLevel.getCurrent(), 
        required: quantity 
      });
    }

    const oldLevel = Number(this._props.stockLevel.getCurrent());
    this._props.stockLevel = this._props.stockLevel.remove(quantity);
    const newLevel = Number(this._props.stockLevel.getCurrent());
    const normalizedNotes = notes?.trim() || null;

    this.touch();

    this.addEvent(
      new StockRemovedEvent(
        this.id.toString(),
        {
          quantity,
          oldStockLevel: oldLevel,
          newStockLevel: newLevel,
          orderId: orderId || null,
          reason,
          createdBy: actor,
          notes: normalizedNotes,
        }
      ),
    );

    if (newLevel <= 10) {
      this.addEvent(
        new StockLowWarningEvent(
          this.id.toString(),
          {
            stockLevel: newLevel,
          } as StockLowWarningPayload
        )
      );
    }
  }

  adjustStock(newQuantity: number, reason: string, createdBy: string): void {
    if (newQuantity < 0) {
      throw new InvalidStockLevelException({ quantity: newQuantity });
    }

    const currentStock = this._props.stockLevel.getCurrent();
    const difference = newQuantity - currentStock;

    if (difference === 0) return;

    if (difference > 0) {
      this.addStock(difference, InventoryChangeReason.ADJUSTMENT, createdBy, reason);
    } else {
      this.removeStock(
        Math.abs(difference),
        InventoryChangeReason.ADJUSTMENT,
        createdBy,
        undefined,
        reason,
      );
    }
  }

  updateStockLimits(minStock: number, maxStock: number | null): void {
    if (minStock < 0) {
      throw new InvalidStockLevelException({ value: minStock });
    }

    if (maxStock !== null && maxStock < minStock) {
      throw new InvalidStockLevelException({ value: maxStock, minStock });
    }

    this._props.stockLevel = this._props.stockLevel.updateLimits(minStock, maxStock);
    this.touch();

    this.addEvent(
      new StockLevelUpdatedEvent(
        this.id.toString(),
        {
          minStock,
          maxStock,
        }
      ),
    );
  }

  reserveStock(quantity: number, orderId: string): void {
    this.ensureActive();

    const statusBefore = this._props.stockLevel.getStockStatus();
    this._props.stockLevel = this._props.stockLevel.reserve(quantity);
    this.touch();
    const statusAfter = this._props.stockLevel.getStockStatus();

    this.addEvent(
      new StockReservedEvent(
        this.id.toString(),
        {
          orderId,
          quantity,
          reservedTotal: this._props.stockLevel.getReserved(),
          newAvailableLevel: this._props.stockLevel.getAvailable(),
          currentLevel: this._props.stockLevel.getCurrent(),
          stockStatus: statusAfter,
        }
      ),
    );

    if (statusBefore !== statusAfter) {
      if (statusAfter === 'OUT_OF_STOCK') {
        this.addEvent(
          new ProductOutOfStockEvent(
            this.id.toString(),
            {
              orderId,
            }
          ),
        );
      } else if (statusAfter === 'REORDER' || statusAfter === 'CRITICAL') {
        this.addEvent(
          new LowStockWarningEvent(
            this.id.toString(),
            {
              status: statusAfter,
              availableLevel: this._props.stockLevel.getAvailable(),
              suggestedReorder: this._props.stockLevel.getReorderQuantity(),
            }
          ),
        );
      }
    }
  }

  releaseReservedStock(quantity: number, orderId: string, reason: string): void {
    this.ensureActive();

    const statusBefore = this._props.stockLevel.getStockStatus();
    this._props.stockLevel = this._props.stockLevel.cancelReservation(quantity);
    this.touch();
    const statusAfter = this._props.stockLevel.getStockStatus();

    this.addEvent(
      new StockReservationReleasedEvent(
        this.id.toString(),
        {
          orderId,
          quantity,
          newAvailableLevel: this._props.stockLevel.getAvailable(),
          reason: reason.trim(),
        }
      ),
    );

    if (statusBefore === 'OUT_OF_STOCK' && statusAfter !== 'OUT_OF_STOCK') {
      this.addEvent(
        new ProductBackInStockEvent(
          this.id.toString(),
          {
            availableLevel: this._props.stockLevel.getAvailable(),
          }
        ),
      );
    }
  }

  // ==================== PRODUCT STATUS COMMANDS ====================

  activate(): void {
    if (this._props.isActive) return;

    this._props.isActive = true;
    this.touch();

    this.addEvent(new ProductActivatedEvent(this.id.toString(), {}));
  }

  deactivate(): void {
    if (!this._props.isActive) return;

    this._props.isActive = false;
    this.touch();

    this.addEvent(new ProductDeactivatedEvent(this.id.toString(), {}));
  }

  feature(): void {
    this.ensureActive();

    if (this._props.isFeatured) return;

    this._props.isFeatured = true;
    this.touch();

    this.addEvent(
      new ProductFeaturedEvent(
        this.id.toString(),
        {
          isFeatured: true,
          stockStatus: this._props.stockLevel.getStockStatus(),
        }
      ),
    );
  }

  unfeature(): void {
    if (!this._props.isFeatured) return;

    this._props.isFeatured = false;
    this.touch();

    this.addEvent(
      new ProductFeaturedEvent(
        this.id.toString(),
        {
          isFeatured: false,
          stockStatus: this._props.stockLevel.getStockStatus(),
        }
      ),
    );
  }

  markAsSeasonal(): void {
    this.ensureActive();
    if (this._props.seasonalFlag) return;

    this._props.seasonalFlag = true;
    this.touch();

    this.addEvent(
      new ProductSeasonalStatusChangedEvent(
        this.id.toString(),
        {
          isSeasonal: true,
        }
      ),
    );
  }

  markAsNonSeasonal(): void {
    this.ensureActive();
    if (!this._props.seasonalFlag) return;

    this._props.seasonalFlag = false;
    this.touch();

    this.addEvent(
      new ProductSeasonalStatusChangedEvent(
        this.id.toString(),
        {
          isSeasonal: false,
        }
      ),
    );
  }

  // ==================== TAGS & IMAGES COMMANDS ====================

  addTag(tag: string): void {
    if (!tag || tag.trim().length === 0) {
      throw new InvalidProductTagException();
    }
    this._props.tags = this._props.tags.add(tag.trim());
    this.touch();
  }

  removeTag(tag: string): void {
    this._props.tags = this._props.tags.remove(tag);
    this.touch();
  }

  setTags(tags: string[]): void {
    const newTags = ProductTags.fromArray(tags);
    if (this._props.tags.equals(newTags)) return;

    this._props.tags = newTags;
    this.touch();
  }

  setImages(images: ImageData[]): void {
    const newImages = ProductImages.fromArray(images);
    if (this._props.images?.equals(newImages)) return;

    this._props.images = newImages;
    this.touch();
  }

  clearImages(): void {
    this._props.images = null;
    this.touch();
  }

  // ================== REVIEW COMMANDS ==================

  addReview(rating: number, customerId: string, comment?: string): void {
    this.ensureActive();

    const currentTotalSum = this._props.rating.getValue() * this._props.totalReviews;
    this._props.totalReviews += 1;
    const newAverage = (currentTotalSum + rating) / this._props.totalReviews;
    this._props.rating = Rating.fromValue(newAverage);

    this.touch();

    this.addEvent(
      new ProductReviewAddedEvent(
        this.id.toString(),
        {
          customerId,
          rating,
          comment: comment ?? null,
          newAverage: this._props.rating.getValue(),
          totalReviews: this._props.totalReviews,
        }
      ),
    );
  }

  updateReview(oldRating: number, newRating: number, customerId: string, comment?: string): void {
    this.ensureActive();
    if (oldRating === newRating) return;

    const currentTotalSum = this._props.rating.getValue() * this._props.totalReviews;
    const newAverage = (currentTotalSum - oldRating + newRating) / this._props.totalReviews;

    this._props.rating = Rating.fromValue(newAverage);
    this.touch();

    this.addEvent(
      new ProductReviewUpdatedEvent(
        this.id.toString(),
        {
          customerId,
          oldRating,
          newRating,
          newAverage: this._props.rating.getValue(),
          comment: comment ?? null,
        }
      ),
    );
  }

  removeReview(rating: number, customerId: string): void {
    this.ensureActive();

    const currentTotalSum = this._props.rating.getValue() * this._props.totalReviews;
    this._props.totalReviews -= 1;

    if (this._props.totalReviews <= 0) {
      this._props.totalReviews = 0;
      this._props.rating = Rating.unrated();
    } else {
      const newAverage = (currentTotalSum - rating) / this._props.totalReviews;
      this._props.rating = Rating.fromValue(newAverage);
    }

    this.touch();

    this.addEvent(
      new ProductReviewRemovedEvent(
        this.id.toString(),
        {
          customerId,
          newAverage: this._props.rating.getValue(),
          totalReviews: this._props.totalReviews,
        }
      ),
    );
  }

  // ==================== SOFT DELETE ====================

  softDelete(deletedBy?: string): void {
    if (this.isDeleted) {
      throw new InvalidProductDeletionStateException({ state: 'DELETED' });
    }

    this._props.deletedAt = new Date();
    this._props.isActive = false;
    this.touch();

    this.addEvent(
      new ProductDeletedEvent(
        this.id.toString(),
        {
          sku: this._props.sku?.getValue() ?? null,
          nameEn: this._props.nameEn,
          nameAr: this._props.nameAr,
          deletedBy: deletedBy ?? null,
          inventorySnapshot: {
            currentStock: this._props.stockLevel.getCurrent(),
            reservedStock: this._props.stockLevel.getReserved(),
          },
        }
      ),
    );
  }

  restore(restoredBy?: string): void {
    if (!this.isDeleted) {
      throw new InvalidProductDeletionStateException({ state: 'NOT_DELETED' });
    }

    this._props.deletedAt = null;
    this.touch();

    this.addEvent(
      new ProductRestoredEvent(
        this.id.toString(),
        {
          sku: this._props.sku?.getValue() ?? null,
          restoredBy,
        }
      ),
    );
  }

  // ==================== QUERIES ====================

  ensureActive(): void {
    if (!this._props.isActive) {
      throw new ProductNotActiveException();
    }
  }

  override get id(): ProductId {
    return this._props.id;
  }

  get sku(): SKU | null {
    return this._props.sku;
  }

  get slug(): string {
    return this._props.slug;
  }

  get nameEn(): string {
    return this._props.nameEn;
  }

  get nameAr(): string {
    return this._props.nameAr;
  }

  get descriptionEn(): string | null {
    return this._props.descriptionEn;
  }

  get descriptionAr(): string | null {
    return this._props.descriptionAr;
  }

  get unit(): string {
    return this._props.unit;
  }

  get price(): Money {
    return this._props.price;
  }

  get priceUnit(): number {
    return this._props.priceUnit;
  }

  get priceAmount(): bigint {
    return this._props.price.cents;
  }

  get supplierId(): SupplierId {
    return this._props.supplierId;
  }

  get currentStock(): number {
    return this._props.stockLevel.getCurrent();
  }

  get quantity(): { min: number; max: number; step: number; default: number } {
    return {
      min: this._props.minOrderQty,
      max: this._props.maxOrderQty,
      step: this._props.orderStep,
      default: this._props.defaultOrderQty,
    };
  }

  get stock(): { current: number; max: number | null; low_stock_threshold: number; isInStock: boolean } {
    return {
      current: this._props.stockLevel.getCurrent(),
      max: this._props.stockLevel.getMax(),
      low_stock_threshold: this._props.stockLevel.getMin(),
      isInStock: this.isInStock,
    };
  }

  get defaultOrderQty(): number {
    return this._props.defaultOrderQty;
  }

  get minOrderQty(): number {
    return this._props.minOrderQty;
  }

  get maxOrderQty(): number {
    return this._props.maxOrderQty;
  }

  get orderStep(): number {
    return this._props.orderStep;
  }

  get minStock(): number {
    return this._props.stockLevel.getMin();
  }

  get maxStock(): number | null {
    return this._props.stockLevel.getMax();
  }

  get stockLevel(): StockLevel {
    return this._props.stockLevel;
  }

  get isSeasonal(): boolean {
    return this._props.seasonalFlag;
  }

  get isActive(): boolean {
    return this._props.isActive;
  }

  get isFeatured(): boolean {
    return this._props.isFeatured;
  }

  get specifications(): ProductSpecifications | null {
    return this._props.specifications;
  }

  get isDeleted(): boolean {
    return this._props.deletedAt !== null;
  }

  get images(): ProductImages | null {
    return this._props.images;
  }

  get categoryId(): string | null {
    return this._props.categoryId;
  }

  get tags(): ProductTags {
    return this._props.tags;
  }

  get tagsArray(): ReadonlyArray<string> {
    return this._props.tags.toArray();
  }

  get rating(): Rating {
    return this._props.rating;
  }

  get ratingValue(): number {
    return this._props.rating.getValue();
  }

  get totalReviews(): number {
    return this._props.totalReviews;
  }

  get discount(): ProductDiscount {
    return ProductDiscount.create(
      this._props.discountType,
      this._props.discountValue,
      this._props.discountStartsAt,
      this._props.discountEndsAt,
    );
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

  get isInStock(): boolean {
    return this._props.stockLevel.isInStock();
  }

  // ==================== BUSINESS RULES ====================

  isAvailableForPurchase(): boolean {
    return this._props.isActive && !this.isDeleted && this.isInStock;
  }

  isLowStock(): boolean {
    return this._props.stockLevel.isLow();
  }

  isOutOfStock(): boolean {
    return this._props.stockLevel.isOutOfStock();
  }

  canFulfillQuantity(quantity: number): boolean {
    return this._props.stockLevel.canRemove(quantity);
  }

  hasTag(tag: string): boolean {
    return this._props.tags.includes(tag);
  }

  belongsToCategory(categoryId: string): boolean {
    return this._props.categoryId === categoryId;
  }

  isFromSupplier(supplierId: SupplierId): boolean {
    return this._props.supplierId.equals(supplierId);
  }

  calculateReorderQuantity(): number {
    if (!this.isLowStock()) {
      return 0;
    }

    const maxStock = this._props.stockLevel.getMax();
    if (maxStock === null) {
      return this._props.stockLevel.getMin() * 2 - this._props.stockLevel.getCurrent();
    }

    return maxStock - this._props.stockLevel.getCurrent();
  }

  // ==================== PRIVATE HELPERS ====================

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  toObject(): ProductProps {
    return { ...this._props };
  }
}

