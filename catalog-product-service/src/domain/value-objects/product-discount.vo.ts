import { DiscountType } from '@shared/domain/enums';

export class ProductDiscount {
  private constructor(
    private readonly discountType: DiscountType | null,
    private readonly discountValue: bigint | null,
    private readonly discountStartsAt: Date | null,
    private readonly discountEndsAt: Date | null,
  ) {}

  static create(
    discountType: DiscountType | null,
    discountValue: bigint | null,
    discountStartsAt: Date | null,
    discountEndsAt: Date | null,
  ): ProductDiscount {
    return new ProductDiscount(
      discountType,
      discountValue,
      discountStartsAt,
      discountEndsAt,
    );
  }

  static empty(): ProductDiscount {
    return new ProductDiscount(null, null, null, null);
  }

  // Returns true if discount is currently active
  isActive(): boolean {
    const now = new Date();
    if (this.discountStartsAt && now < this.discountStartsAt) return false;
    if (this.discountEndsAt && now > this.discountEndsAt) return false;
    return this.discountValue !== null && this.discountType !== null;
  }

  // Returns discounted price in minor units (BigInt)
  applyTo(originalPrice: bigint): bigint {
    if (!this.isActive() || this.discountType === null || this.discountValue === null) return originalPrice;

    if (this.discountType === DiscountType.PERCENTAGE) {
      // discountValue is basis points: 2000 = 20.00%
      return originalPrice - (originalPrice * BigInt(this.discountValue) / 10000n);
    }

    if (this.discountType === DiscountType.FIXED_AMOUNT) {
      const discounted = originalPrice - BigInt(this.discountValue);
      return discounted < 0n ? 0n : discounted;
    }

    return originalPrice;
  }

  get type(): DiscountType | null {
    return this.discountType;
  }

  get value(): bigint | null {
    return this.discountValue;
  }

  get startsAt(): Date | null {
    return this.discountStartsAt;
  }

  get endsAt(): Date | null {
    return this.discountEndsAt;
  }

  equals(other: ProductDiscount): boolean {
    return (
      this.discountType === other.discountType &&
      this.discountValue === other.discountValue &&
      this.discountStartsAt?.getTime() === other.discountStartsAt?.getTime() &&
      this.discountEndsAt?.getTime() === other.discountEndsAt?.getTime()
    );
  }
}
