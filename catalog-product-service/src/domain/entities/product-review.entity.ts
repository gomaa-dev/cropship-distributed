/**
 * ================================================================
 * PRODUCT REVIEW ENTITY
 * ================================================================
 * Local entity within Product aggregate
 * Business Rules:
 * - One review per customer per product
 * - Rating must be 1-5
 * - Reviews can be updated by customer
 * ================================================================
 */
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';

import { ReviewImageData } from '../value-objects/product-images.vo';
import { InvalidRatingException, InvalidReviewCommentException } from '../../exceptions/product.exceptions';

// ================================================================
// PRODUCT REVIEW ENTITY
// ================================================================

export interface ProductReviewPersistenceProps {
  id: number;
  productId: string;
  customerId: string;
  rating: number;
  comment: string | null;
  images: ReviewImageData[];
  createdAt: Date;
  updatedAt: Date;
}

interface ProductReviewProps {
  id: number;
  productId: ProductId;
  customerId: CustomerId;
  rating: number;
  comment: string | null;
  images: ReviewImageData[];
  createdAt: Date;
  updatedAt: Date;
}

export class ProductReview {
  private readonly id: number;
  private readonly productId: ProductId;
  private readonly customerId: CustomerId;
  private _rating: number;
  private _comment: string | null;
  private _images: ReviewImageData[];

  private readonly createdAt: Date;
  private _updatedAt: Date;

  private constructor(data: ProductReviewProps) {
    this.id = data.id;
    this.productId = data.productId;
    this.customerId = data.customerId;
    this._rating = data.rating;
    this._comment = data.comment;
    this._images = data.images;
    this.createdAt = data.createdAt;
    this._updatedAt = data.updatedAt;

    this.validateInvariants();
  }

  // ==================== FACTORY ====================

  static create(command: {
    productId: ProductId;
    customerId: CustomerId;
    rating: number;
    comment?: string | null;
    images?: ReviewImageData[];
  }): ProductReview {
    return new ProductReview({
      id: 0, // Will be assigned by database
      productId: command.productId,
      customerId: command.customerId,
      rating: command.rating,
      comment: command.comment?.trim() || null,
      images: command.images || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromPersistence(data: ProductReviewPersistenceProps): ProductReview {
    return new ProductReview({
      id: data.id,
      productId: ProductId.fromString(data.productId),
      customerId: CustomerId.fromString(data.customerId),
      rating: data.rating,
      comment: data.comment,
      images: data.images,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    if (this._rating < 1 || this._rating > 5) {
      throw new InvalidRatingException({ message: 'Rating must be between 1 and 5' });
    }

    if (this._comment && this._comment.length > 1000) {
      throw new InvalidReviewCommentException({ message: 'Review comment cannot exceed 1000 characters' });
    }
  }

  // ==================== COMMANDS ====================

  update(rating: number, comment?: string): void {
    if (rating < 1 || rating > 5) {
      throw new InvalidRatingException({ message: 'Rating must be between 1 and 5' });
    }

    if (comment && comment.length > 1000) {
      throw new InvalidReviewCommentException({ message: 'Review comment cannot exceed 1000 characters' });
    }

    this._rating = rating;
    this._comment = comment?.trim() || null;
    this.touch();
  }

  updateImages(images: ReviewImageData[]): void {
    this._images = [...images];
    this.touch();
  }

  // ==================== QUERIES ====================

  getId(): number {
    return this.id;
  }

  getProductId(): ProductId {
    return this.productId;
  }

  getCustomerId(): CustomerId {
    return this.customerId;
  }

  getRating(): number {
    return this._rating;
  }

  getComment(): string | null {
    return this._comment;
  }

  getImages(): ReviewImageData[] {
    return [...this._images]; // Defensive copy
  }

  hasComment(): boolean {
    return this._comment !== null && this._comment.length > 0;
  }

  hasImages(): boolean {
    return this._images.length > 0;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this._updatedAt;
  }

  isPositive(): boolean {
    return this._rating >= 4;
  }

  isNegative(): boolean {
    return this._rating <= 2;
  }

  // ==================== PRIVATE HELPERS ====================

  private touch(): void {
    this._updatedAt = new Date();
  }

  // ==================== PERSISTENCE ====================

  toPersistence(): ProductReviewPersistenceProps {
    return {
      id: this.id,
      productId: this.productId.toString(),
      customerId: this.customerId.toString(),
      rating: this._rating,
      comment: this._comment,
      images: this._images,
      createdAt: this.createdAt,
      updatedAt: this._updatedAt,
    };
  }

  toPublic() {
    return {
      id: this.id,
      customerId: this.customerId.toString(),
      rating: this._rating,
      comment: this._comment,
      images: this._images,
      createdAt: this.createdAt,
      updatedAt: this._updatedAt,
    };
  }
}

