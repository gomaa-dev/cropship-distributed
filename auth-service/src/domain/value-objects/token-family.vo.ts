import * as crypto from 'crypto';

export class TokenFamily {
  private constructor(private readonly value: string) {
    this.validate();
  }

  static create(): TokenFamily {
    return new TokenFamily(crypto.randomUUID());
  }

  static fromString(value: string): TokenFamily {
    return new TokenFamily(value);
  }

  private validate(): void {
    if (!this.value || this.value.trim().length === 0) {
      throw new Error('TokenFamily cannot be empty');
    }
  }

  toString(): string {
    return this.value;
  }

  equals(other: TokenFamily): boolean {
    return this.value === other.value;
  }
}
