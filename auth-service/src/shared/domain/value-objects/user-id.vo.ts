import { v4 as uuidv4 } from 'uuid';

export class UserId {
  private constructor(private readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('UserId cannot be empty');
    }
  }

  public static create(): UserId {
    return new UserId(uuidv4());
  }

  public static fromString(id: string): UserId {
    return new UserId(id);
  }

  public getValue(): string {
    return this.value;
  }

  public equals(other: UserId): boolean {
    return !!other && this.value === other.getValue();
  }
}
