import { normalizePhoneNumber } from '../../phone.utils';

describe('normalizePhoneNumber', () => {
  it('should normalize valid phone numbers to standard E.164 format with country code and +', () => {
    // Egyptian mobile numbers
    expect(normalizePhoneNumber('+201012345678')).toBe('+201012345678');
    expect(normalizePhoneNumber('01012345678')).toBe('+201012345678');
    expect(normalizePhoneNumber('201012345678')).toBe('+201012345678');
    expect(normalizePhoneNumber('00201012345678')).toBe('+201012345678');
  });

  it('should successfully parse other valid international numbers', () => {
    expect(normalizePhoneNumber('+16502530000')).toBe('+16502530000');
    
    // Mismatch scenario verification:
    // Write under one format (with +) and parse/match under the other (without +)
    const storedPhone = '+16502530000';
    const inputPhone = '16502530000';
    expect(normalizePhoneNumber(inputPhone)).toBe(storedPhone);
  });

  it('should throw an error on empty or invalid phone numbers', () => {
    expect(() => normalizePhoneNumber('')).toThrow('must not be empty');
    expect(() => normalizePhoneNumber('not-a-phone')).toThrow('Failed to normalize');
    expect(() => normalizePhoneNumber('+123')).toThrow('Failed to normalize');
  });
});
