import { Product } from '../../../modules/product/internal/domain/models/product.aggregate';
import { ImageData } from '../../../modules/product/internal/domain/models/value-objects/product-images.vo';
import { faker } from '../utils/faker';

export const createTestProduct = (
  overrides: Partial<{
    sku: string;
    nameEn: string;
    nameAr: string;
    descriptionEn: string;
    descriptionAr: string;
    unit: string;
    price: number;
    supplierId: string;
    initialStock: number;
    minStock: number;
    maxStock: number;
    categoryId: string;
    tags: string[];
    images: ImageData[];
    slug: string;
  }> = {},
): Product => {
  return Product.create({
    sku: overrides.sku ?? faker.string.alphanumeric(8).toUpperCase(),
    slug: overrides.slug ?? faker.lorem.slug(),
    nameEn: overrides.nameEn ?? faker.commerce.productName(),
    nameAr: overrides.nameAr ?? faker.commerce.productName(),
    descriptionEn: overrides.descriptionEn ?? faker.commerce.productDescription(),
    descriptionAr: overrides.descriptionAr ?? faker.commerce.productDescription(),
    unit: overrides.unit ?? 'kg',
    price: overrides.price ?? parseInt(faker.commerce.price({ min: 10, max: 1000, dec: 0 })),
    supplierId: overrides.supplierId ?? faker.string.uuid(),
    initialStock: overrides.initialStock ?? 100,
    minStock: overrides.minStock ?? 10,
    maxStock: overrides.maxStock ?? 500,
    categoryId: overrides.categoryId ?? null,
    tags: overrides.tags ?? [faker.commerce.productAdjective()],
    images: overrides.images ?? [{ url: faker.image.url(), alt: 'Product image', isPrimary: true }],
  });
};
