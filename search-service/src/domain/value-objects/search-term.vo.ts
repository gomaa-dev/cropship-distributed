import { InvalidSearchTermException } from '../../domain/exceptions/search.exceptions';

export class SearchTerm {
  private readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  public static create(value: string): SearchTerm {
    if (!value) {
      throw new InvalidSearchTermException({ term: value, reason: 'empty' });
    }

    const trimmed = value.trim();

    if (trimmed.length < 2) {
      throw new InvalidSearchTermException({ term: trimmed, reason: 'too_short', minLength: 2 });
    }

    if (trimmed.length > 200) {
      throw new InvalidSearchTermException({ term: trimmed, reason: 'too_long', maxLength: 200 });
    }

    // Basic sanitization: remove common SQL injection characters
    const sanitized = trimmed.replace(/['";\\]/g, '');

    if (sanitized.length < 2) {
      throw new InvalidSearchTermException({ term: sanitized, reason: 'invalid_after_sanitization' });
    }

    return new SearchTerm(sanitized);
  }

  public get originalValue(): string {
    return this.value;
  }

  public get normalizedValue(): string {
    return this.value.toLowerCase();
  }

  public toString(): string {
    return this.value;
  }
}

