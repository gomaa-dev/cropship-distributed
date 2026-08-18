import * as crypto from 'crypto';

export class TemplateId {
  private constructor(private readonly _value: string) {}

  static create(): TemplateId {
    return new TemplateId(crypto.randomUUID());
  }

  static fromString(value: string): TemplateId {
    return new TemplateId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: TemplateId): boolean {
    return this._value === other._value;
  }
}
