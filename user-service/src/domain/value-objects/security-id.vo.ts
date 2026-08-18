import { v4 as uuidv4 } from 'uuid';

export class SecurityId {
  private constructor(private readonly _value: string) {
    this.validate(_value);
  }

  public get value(): string {
    return this._value;
  }

  public static create(): SecurityId {
    return new SecurityId(uuidv4());
  }

  public static fromString(value: string): SecurityId {
    return new SecurityId(value);
  }

  public equals(other: SecurityId): boolean {
    if (!other) return false;
    return this._value === other.value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('SecurityId cannot be empty');
    }
  }
}
