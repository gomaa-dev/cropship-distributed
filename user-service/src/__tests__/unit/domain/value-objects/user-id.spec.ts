import { UserId } from '@shared/domain/value-object/user-id.vo';

describe('UserId Value Object', () => {
  it('should create a valid UserId with random UUID', () => {
    const id = UserId.create();
    expect(id.value).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });

  it('should create UserId from string', () => {
    const uuid = '550e8400-e29b-41d4-a716-446655440000';
    const id = UserId.fromString(uuid);
    expect(id.value).toBe(uuid);
  });
});
