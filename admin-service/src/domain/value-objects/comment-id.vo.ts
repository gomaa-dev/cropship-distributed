import * as crypto from 'crypto';

export class CommentId {
  private constructor(private readonly _value: string) {}

  static create(): CommentId {
    return new CommentId(crypto.randomUUID());
  }

  static fromString(value: string): CommentId {
    return new CommentId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: CommentId): boolean {
    return this._value === other._value;
  }
}
