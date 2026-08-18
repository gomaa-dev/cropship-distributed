// ================================================================
// PRODUCT IMAGES VALUE OBJECT
// ================================================================

export interface ImageData {
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

/**
 * Review image data — simple URL + alt pair for user-uploaded review photos.
 * Kept separate from ImageData to avoid coupling review images to product image structure.
 */
export interface ReviewImageData {
  url: string;
  alt?: string;
}

/**
 * Convenience shape for API consumers (Flutter, web).
 * Derived from ImageData[] — never stored directly.
 */
export interface ProductImagesDTO {
  main: string;
  gallery: string[];
}

import { InvalidProductImageException } from '../../domain/exceptions/product.exceptions';

export class ProductImages {
  private readonly images: ReadonlyArray<ImageData>;

  private constructor(images: ImageData[]) {
    this.images = this.validateAndNormalize(images);
  }

  /**
   * The Domain-facing factory.
   * Expects the "Staff Standard": A clean array.
   */
  static fromArray(images: ImageData[]): ProductImages {
    if (!images || images.length === 0) {
      throw new InvalidProductImageException({ message: 'ProductImages cannot be empty if initialized' });
    }
    return new ProductImages([...images]); // Shield from external mutation
  }

  /**
   * Forgiving Input Handler for Factories.
   */
  static fromCommand(images?: ImageData[] | null): ProductImages | null {
    if (!images || images.length === 0) return null;
    return this.fromArray(images);
  }

  static empty(): ProductImages {
    return new ProductImages([]);
  }

  private validateAndNormalize(images: ImageData[]): ReadonlyArray<ImageData> {
    const normalized = [...images];

    // Validate each image has a URL
    for (const img of normalized) {
      if (!img.url || img.url.trim().length === 0) {
        throw new InvalidProductImageException({ message: 'Image URL cannot be empty' });
      }
    }

    // Business rule: Maximum 10 images per product
    if (normalized.length > 10) {
      throw new InvalidProductImageException({ message: 'Product cannot have more than 10 images' });
    }

    // Business rule: Must have at least one primary image
    const primaryCount = normalized.filter((img) => img.isPrimary).length;

    if (primaryCount > 1) {
      throw new InvalidProductImageException({ message: 'Cannot have multiple primary images' });
    }

    if (normalized.length > 0 && primaryCount === 0) {
      // Make first image primary by default
      normalized[0] = { ...normalized[0], isPrimary: true };
    }

    return Object.freeze(normalized);
  }

  // ==================== CONVENIENCE GETTERS ====================

  /**
   * Returns the primary image URL.
   * Consumers get the "main" image without filtering.
   */
  get main(): string | null {
    const primary = this.images.find((img) => img.isPrimary);
    return primary?.url ?? this.images[0]?.url ?? null;
  }

  /**
   * Returns non-primary image URLs.
   * Consumers get the "gallery" without filtering.
   */
  get gallery(): string[] {
    return this.images.filter((img) => !img.isPrimary).map((img) => img.url);
  }

  // ==================== CORE API ====================

  getPrimaryImage(): ImageData | null {
    return this.images.find((img) => img.isPrimary) || this.images[0] || null;
  }

  getAll(): ReadonlyArray<ImageData> {
    return this.images;
  }

  count(): number {
    return this.images.length;
  }

  isEmpty(): boolean {
    return this.images.length === 0;
  }

  /**
   * Returns the convenience { main, gallery } shape for API responses.
   */
  toDTO(): ProductImagesDTO | null {
    const mainUrl = this.main;
    if (!mainUrl) return null;
    return {
      main: mainUrl,
      gallery: this.gallery,
    };
  }

  toObject(): { images: ReadonlyArray<ImageData>; primaryImage: ImageData | null; count: number } {
    return {
      images: this.images,
      primaryImage: this.getPrimaryImage(),
      count: this.count(),
    };
  }

  toArray(): ReadonlyArray<string> {
    return this.images.map((img) => img.url);
  }

  equals(other: ProductImages): boolean {
    if (this.images.length !== other.images.length) {
      return false;
    }

    return this.images.every((img, index) => img.url === other.images[index].url);
  }
}

