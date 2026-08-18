import { InvalidEventCodeException } from '../../domain/exceptions/notification.exceptions';

export class EventCode {
  private constructor(private readonly value: string) {
    this.validate(value);
  }

  static fromString(value: string): EventCode {
    return new EventCode(value);
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidEventCodeException({ message: 'EventCode cannot be empty' });
    }
    // Optional: add regex validation for event code format if specified
  }

  toString(): string {
    return this.value;
  }

  equals(other: EventCode): boolean {
    return this.value === other.value;
  }
}

