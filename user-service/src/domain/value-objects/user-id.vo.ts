import * as crypto from 'crypto';

export class UserId {
  // Use 'readonly' to ensure the VO is truly immutable
  private constructor(private readonly _value: string) {}

  static create(): UserId {
    return new UserId(crypto.randomUUID());
  }

  static fromString(value: string): UserId {
    // In a large system, you would add a UUID validation check here
    return new UserId(value);
  }
  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  /** * Keep equals() for domain comparisons
   */
  equals(other: UserId): boolean {
    return this._value === other._value;
  }
}
