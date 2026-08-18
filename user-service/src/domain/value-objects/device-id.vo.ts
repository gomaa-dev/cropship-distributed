import { v4 as uuidv4 } from 'uuid';

export class DeviceId {
  private constructor(private readonly _value: string) {
    this.validate(_value);
  }

  public get value(): string {
    return this._value;
  }

  public static create(): DeviceId {
    return new DeviceId(uuidv4());
  }

  public static fromString(value: string): DeviceId {
    return new DeviceId(value);
  }

  public equals(other: DeviceId): boolean {
    if (!other) return false;
    return this._value === other.value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('DeviceId cannot be empty');
    }
  }
}
