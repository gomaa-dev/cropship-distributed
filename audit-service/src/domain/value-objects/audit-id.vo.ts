import * as crypto from 'crypto';

export class AuditId {
  private constructor(public readonly value: string) {}

  static create(): AuditId {
    return new AuditId(crypto.randomUUID());
  }

  static fromString(value: string): AuditId {
    return new AuditId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: AuditId): boolean {
    return this.value === other.value;
  }
}
