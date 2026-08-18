// ================================================================
// PRODUCT TAGS VALUE OBJECT
// ================================================================
import { InvalidProductTagException } from '../../domain/exceptions/product.exceptions';

export class ProductTags {
  private readonly tags: ReadonlySet<string>;

  private constructor(tags: Set<string>) {
    // Tags must be uniform (lowercase and trimmed)
    this.tags = new Set(Array.from(tags).map((t) => t.toLowerCase().trim()));
    this.validate();
  }

  static fromArray(tags: string[]): ProductTags {
    const cleanTags = tags
      .filter((t) => t && t.trim().length > 0)
      .map((t) => t.toLowerCase().trim());
    return new ProductTags(new Set(cleanTags));
  }

  static empty(): ProductTags {
    return new ProductTags(new Set());
  }

  private validate(): void {
    // Business rule: Maximum 20 tags per product
    if (this.tags.size > 20) {
      throw new InvalidProductTagException({ message: 'Product cannot have more than 20 tags' });
    }

    // Business rule: Tag length limits
    for (const tag of this.tags) {
      if (tag.length > 30) {
        throw new InvalidProductTagException({ message: 'Tag cannot exceed 30 characters' });
      }
    }
  }

  add(tag: string): ProductTags {
    const cleanTag = tag.toLowerCase().trim();

    if (!cleanTag) {
      throw new InvalidProductTagException({ message: 'Tag cannot be empty' });
    }

    if (this.tags.has(cleanTag)) {
      return this; // Already exists, return same instance
    }

    const newTags = new Set(this.tags);
    newTags.add(cleanTag);
    return new ProductTags(newTags);
  }

  remove(tag: string): ProductTags {
    const cleanTag = tag.toLowerCase().trim();

    if (!this.tags.has(cleanTag)) {
      return this; // Doesn't exist, return same instance
    }

    const newTags = new Set(this.tags);
    newTags.delete(cleanTag);
    return new ProductTags(newTags);
  }

  includes(tag: string): boolean {
    return this.tags.has(tag.toLowerCase().trim());
  }

  isEmpty(): boolean {
    return this.tags.size === 0;
  }

  count(): number {
    return this.tags.size;
  }

  toArray(): ReadonlyArray<string> {
    return Array.from(this.tags);
  }

  // Find common tags with another product
  getCommonTags(other: ProductTags): string[] {
    return Array.from(this.tags).filter((tag) => other.includes(tag));
  }

  // Calculate similarity score (0-1) based on common tags
  similarityScore(other: ProductTags): number {
    if (this.isEmpty() || other.isEmpty()) {
      return 0;
    }

    const common = this.getCommonTags(other).length;
    const total = new Set([...this.tags, ...other.tags]).size;

    return common / total;
  }

  equals(other: ProductTags): boolean {
    if (this.tags.size !== other.tags.size) {
      return false;
    }

    return Array.from(this.tags).every((tag) => other.includes(tag));
  }
}

