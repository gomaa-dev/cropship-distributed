import { SKU } from '../../../../domain/models/value-objects/sku-vo';

describe('SKU Value Object', () => {
  it('should create a valid SKU', () => {
    const sku = SKU.create('PROD-123_ABC');
    expect(sku.toString()).toBe('PROD-123_ABC');
  });

  it('should throw if empty', () => {
    expect(() => SKU.create('')).toThrow('SKU cannot be empty');
  });

  it('should throw if too long', () => {
    expect(() => SKU.create('a'.repeat(51))).toThrow('SKU cannot exceed 50 characters');
  });

  it('should throw if invalid characters', () => {
    expect(() => SKU.create('PROD 123')).toThrow('SKU can only contain letters, numbers, hyphens, and underscores');
    expect(() => SKU.create('PROD@123')).toThrow('SKU can only contain letters, numbers, hyphens, and underscores');
  });

  it('should compare for equality', () => {
    const sku1 = SKU.create('SKU-1');
    const sku2 = SKU.create('SKU-1');
    const sku3 = SKU.create('SKU-2');

    expect(sku1.equals(sku2)).toBe(true);
    expect(sku1.equals(sku3)).toBe(false);
  });
});
