// ================================================================
// RATING VALUE OBJECT
// ================================================================

import { InvalidRatingException } from '../../domain/exceptions/product.exceptions';

export class Rating {
  private readonly value: number;
  private readonly rated: boolean;

  private constructor(value: number, isRated: boolean) {
    this.value = isRated ? Math.round(value * 100) / 100 : 0;
    this.rated = isRated;
    this.validate();
  }

  static fromValue(value: number): Rating {
    return new Rating(value, true);
  }

  static unrated(): Rating {
    return new Rating(0, false);
  }

  private validate(): void {
    if (this.rated && (this.value < 0 || this.value > 5)) {
      throw new InvalidRatingException({ message: 'Rating must be between 0 and 5' });
    }

    if (!this.rated && this.value !== 0) {
      throw new InvalidRatingException({ message: 'Rating must be 0 for unrated products' });
    }
  }

  getValue(): number {
    return this.value;
  }

  isUnrated(): boolean {
    return !this.rated;
  }

  isRated(): boolean {
    return this.rated;
  }

  // Get rating rounded to nearest 0.5 (for star display)
  getRoundedHalf(): number {
    return Math.round(this.value * 2) / 2;
  }

  getFullStars(): number {
    return Math.floor(this.value);
  }

  hasHalfStar(): boolean {
    return this.value % 1 >= 0.5;
  }

  isExcellent(): boolean {
    return this.rated && this.value >= 4.5;
  }

  isGood(): boolean {
    return this.rated && this.value >= 3.5 && this.value < 4.5;
  }

  isAverage(): boolean {
    return this.rated && this.value >= 2.5 && this.value < 3.5;
  }

  isPoor(): boolean {
    return this.rated && this.value < 2.5;
  }

  toString(): string {
    if (!this.rated) {
      return 'Not rated';
    }
    return `${this.value.toFixed(1)} stars`;
  }

  equals(other: Rating): boolean {
    return this.value === other.value && this.rated === other.rated;
  }
}

