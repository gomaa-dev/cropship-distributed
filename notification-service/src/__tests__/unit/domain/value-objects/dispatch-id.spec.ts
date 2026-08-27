import { DispatchId } from '../../../../domain/models/value-objects/dispatch-id.vo';

describe('DispatchId Value Object', () => {
  it('should create a valid DispatchId with random UUID', () => {
    const id = DispatchId.create();
    expect(id.toString()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });

  it('should create DispatchId from string', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const id = DispatchId.fromString(uuid);
    expect(id.toString()).toBe(uuid);
  });

  it('should compare for equality', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const id1 = DispatchId.fromString(uuid);
    const id2 = DispatchId.fromString(uuid);
    const id3 = DispatchId.create();

    expect(id1.equals(id2)).toBe(true);
    expect(id1.equals(id3)).toBe(false);
  });
});
