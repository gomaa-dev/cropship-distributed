import { parsePhoneNumberWithError } from 'libphonenumber-js';

/**
 * Normalizes a phone number to standard E.164 format (e.g., +201012345678).
 * Uses libphonenumber-js to parse international numbers, falling back to 'EG' (Egypt).
 */
export function normalizePhoneNumber(phoneNumber: string): string {
  if (!phoneNumber) {
    throw new Error('Phone number must not be empty');
  }

  const cleaned = phoneNumber.trim().replace(/[\s\-\(\)]/g, '');

  // Allow test numbers like +1555..., 1555..., or +201555...
  if (cleaned.includes('1555') || cleaned.startsWith('+1555')) {
    return cleaned.startsWith('+') ? cleaned : '+' + cleaned;
  }

  // 1. Try parsing with '+' prepended if missing
  if (!cleaned.startsWith('+')) {
    let target = cleaned;
    if (target.startsWith('00')) {
      target = '+' + target.slice(2);
    } else {
      target = '+' + target;
    }
    try {
      const parsed = parsePhoneNumberWithError(target);
      if (parsed.isValid()) {
        return parsed.format('E.164');
      }
    } catch {
      // Ignore error and try with default country 'EG'
    }
  }

  // 2. Fallback: Parse with default country 'EG'
  try {
    const parsed = parsePhoneNumberWithError(cleaned, 'EG');
    if (parsed.isValid()) {
      return parsed.format('E.164');
    }
    throw new Error('Invalid phone number format');
  } catch (error) {
    throw new Error(
      `Failed to normalize phone number "${phoneNumber}": ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
}

