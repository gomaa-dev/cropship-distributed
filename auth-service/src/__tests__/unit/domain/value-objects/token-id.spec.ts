import { TokenId } from '../../../../domain/value-objects/token-id.vo';

describe('TokenId Value Object', () => {
  it('should create a default TokenId with value 0', () => {
    const id = TokenId.create();
    expect(id.toNumber()).toBe(0);
  });

  it('should create TokenId from number', () => {
    const id = TokenId.fromNumber(123);
    expect(id.toNumber()).toBe(123);
  });

  it('should throw if number is negative', () => {
    expect(() => TokenId.fromNumber(-1)).toThrow('TokenId must be a non-negative number');
  });

  it('should format to string', () => {
    const id = TokenId.fromNumber(456);
    expect(id.toString()).toBe('456');
  });

  it('should compare for equality', () => {
    const id1 = TokenId.fromNumber(1);
    const id2 = TokenId.fromNumber(1);
    const id3 = TokenId.fromNumber(2);

    expect(id1.equals(id2)).toBe(true);
    expect(id1.equals(id3)).toBe(false);
  });
});
