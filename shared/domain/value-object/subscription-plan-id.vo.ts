export class SubscriptionPlanId {
  private constructor(private readonly _value: number) {
    if (_value == undefined || _value == null || _value < 0) {
      throw new Error('SubscriptionPlanId must be a non-negative number');
    }
  }

  /**
   * Used when hydrating from the Database
   */
  static fromNumber(value: number): SubscriptionPlanId {
    return new SubscriptionPlanId(value);
  }

  /**
   * Useful if IDs come from URL params (which are strings)
   */
  static fromString(value: string): SubscriptionPlanId {
    const num = parseInt(value, 10);
    if (isNaN(num)) {
      throw new Error('SubscriptionPlanId must be a valid numeric string');
    }
    return new SubscriptionPlanId(num);
  }

  get value(): string {
    return this._value.toString();
  }

  // Serializers
  toNumber(): number {
    return this._value;
  }

  toString(): string {
    return this._value.toString();
  }

  // Value Object Equality
  equals(other: SubscriptionPlanId): boolean {
    return this._value === other.toNumber();
  }

  // For brand new records (Factory)
  static unassigned(): SubscriptionPlanId {
    return new SubscriptionPlanId(0);
  }

  // The method your Mapper uses
  isUnassigned(): boolean {
    return this._value === 0;
  }
}
