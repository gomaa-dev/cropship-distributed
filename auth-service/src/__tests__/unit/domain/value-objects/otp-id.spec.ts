import { OTPId } from '../../../../domain/value-objects/otp-id.vo';

describe('OTPId Value Object', () => {
  it('should create a default OTPId with value 0', () => {
    const id = OTPId.create();
    expect(id.toNumber()).toBe(0);
  });

  it('should create OTPId from number', () => {
    const id = OTPId.fromNumber(123);
    expect(id.toNumber()).toBe(123);
  });

  it('should throw if number is negative', () => {
    expect(() => OTPId.fromNumber(-1)).toThrow('OTPId must be a non-negative number');
  });

  it('should format to string', () => {
    const id = OTPId.fromNumber(456);
    expect(id.toString()).toBe('456');
  });

  it('should compare for equality', () => {
    const id1 = OTPId.fromNumber(1);
    const id2 = OTPId.fromNumber(1);
    const id3 = OTPId.fromNumber(2);

    expect(id1.equals(id2)).toBe(true);
    expect(id1.equals(id3)).toBe(false);
  });
});
