export class ProductRestrictions {
  private constructor(
    private readonly _applicableProductIds: string[],
    private readonly _applicableCategoryIds: string[],
    private readonly _excludedProductIds: string[],
  ) {}

  static create(data: {
    applicableProductIds?: string[];
    applicableCategoryIds?: string[];
    excludedProductIds?: string[];
  }): ProductRestrictions {
    return new ProductRestrictions(
      data.applicableProductIds ?? [],
      data.applicableCategoryIds ?? [],
      data.excludedProductIds ?? []
    );
  }

  isProductApplicable(productId: string, categoryId?: string): boolean {
    if (this._excludedProductIds.includes(productId)) return false;
    
    const hasProductLimit = this._applicableProductIds.length > 0;
    const hasCategoryLimit = this._applicableCategoryIds.length > 0;
    
    if (!hasProductLimit && !hasCategoryLimit) return true;
    
    const productMatch = hasProductLimit && this._applicableProductIds.includes(productId);
    const categoryMatch = !!(hasCategoryLimit && categoryId && this._applicableCategoryIds.includes(categoryId));
    
    return !!(productMatch || categoryMatch);
  }

  get applicableProductIds(): string[] { return [...this._applicableProductIds]; }
  get applicableCategoryIds(): string[] { return [...this._applicableCategoryIds]; }
  get excludedProductIds(): string[] { return [...this._excludedProductIds]; }
}
