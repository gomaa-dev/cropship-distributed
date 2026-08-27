import { CustomerId } from '@shared/domain/value-object/customer-id.vo';

describe('CustomerId Value Object', () => {
  it('should create a valid CustomerId with random UUID', () => {
    const id = CustomerId.create();
    expect(id.toString()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });

  it('should create CustomerId from string', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const id = CustomerId.fromString(uuid);
    expect(id.toString()).toBe(uuid);
  });

  it('should throw if value is empty', () => {
    expect(() => CustomerId.fromString('')).toThrow('CustomerId cannot be empty');
  });

  it('should compare for equality', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const id1 = CustomerId.fromString(uuid);
    const id2 = CustomerId.fromString(uuid);
    const id3 = CustomerId.create();

    expect(id1.equals(id2)).toBe(true);
    expect(id1.equals(id3)).toBe(false);
  });
});
