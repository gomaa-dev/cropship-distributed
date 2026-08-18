import * as crypto from 'crypto';

export class CorrelationId {
  private constructor(private readonly value: string) {}

  static create(): CorrelationId {
    return new CorrelationId(crypto.randomUUID());
  }

  static fromString(value: string): CorrelationId {
    return new CorrelationId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: CorrelationId): boolean {
    return this.value === other.value;
  }
}
