import { ProductId } from '@shared/domain/value-object/product-id.vo';

describe('ProductId Value Object', () => {
  it('should create a valid ProductId with random UUID', () => {
    const id = ProductId.create();
    expect(id.toString()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });

  it('should create ProductId from string', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const id = ProductId.fromString(uuid);
    expect(id.toString()).toBe(uuid);
  });

  it('should compare for equality', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const id1 = ProductId.fromString(uuid);
    const id2 = ProductId.fromString(uuid);
    const id3 = ProductId.create();

    expect(id1.equals(id2)).toBe(true);
    expect(id1.equals(id3)).toBe(false);
  });
});
