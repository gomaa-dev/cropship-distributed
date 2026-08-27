/**
 * ================================================================
 * QUANTITY VALUE OBJECT
 * ================================================================
 * Represents a quantity of items with business rules and validation
 * Used in Cart, Order, and Inventory contexts
 * ================================================================
 */
import {
  CannotSubtractQuantityException,
  EmptyArrayOperationException,
  InvalidQuantityException,
  QuantityExceededException,
} from '../exceptions/cart.exceptions';

export class Quantity {
  private static readonly MIN_QUANTITY = 0.001; // 1 gram in kg unit
  private static readonly MAX_QUANTITY = 99999;
  private static readonly BULK_THRESHOLD = 50;

  private readonly value: number;

  private constructor(value: number) {
    this.value = value;
    this.validate();
  }

  // ==================== FACTORY METHODS ====================

  static create(value: number): Quantity {
    return new Quantity(value);
  }
  static createMax(): Quantity {
    return new Quantity(Quantity.MAX_QUANTITY);
  }

  static fromNumber(value: number): Quantity {
    return new Quantity(value);
  }

  static one(): Quantity {
    return new Quantity(1);
  }

  static zero(): Quantity {
    return new Quantity(0);
  }

  // ==================== VALIDATION ====================

  private validate(): void {
    if (this.value < 0) {
      throw new InvalidQuantityException('Quantity cannot be negative');
    }

    if (this.value > Quantity.MAX_QUANTITY) {
      throw new QuantityExceededException(`Quantity cannot exceed ${Quantity.MAX_QUANTITY}`);
    }
  }

  // ==================== OPERATIONS ====================

  add(amount: number | Quantity): Quantity {
    const addValue = amount instanceof Quantity ? amount.value : amount;

    if (addValue <= 0) {
      throw new InvalidQuantityException('Amount to add must be positive');
    }

    return new Quantity(this.value + addValue);
  }

  subtract(amount: number | Quantity): Quantity {
    const subtractValue = amount instanceof Quantity ? amount.value : amount;

    if (subtractValue <= 0) {
      throw new InvalidQuantityException('Amount to subtract must be positive');
    }

    if (this.value < subtractValue) {
      throw new CannotSubtractQuantityException(
        `Cannot subtract ${subtractValue} from ${this.value}`,
      );
    }

    return new Quantity(this.value - subtractValue);
  }

  multiply(multiplier: number): Quantity {
    if (multiplier <= 0) {
      throw new InvalidQuantityException('Multiplier must be positive');
    }

    return new Quantity(this.value * multiplier);
  }

  divide(divisor: number): Quantity {
    if (divisor <= 0) {
      throw new InvalidQuantityException('Divisor must be positive');
    }

    return new Quantity(this.value / divisor);
  }

  increment(amount: number = 1): Quantity {
    return this.add(amount);
  }

  decrement(amount: number = 1): Quantity {
    return this.subtract(amount);
  }

  // ==================== COMPARISONS ====================

  equals(other: Quantity): boolean {
    return this.value === other.value;
  }

  isGreaterThan(other: Quantity | number): boolean {
    const compareValue = other instanceof Quantity ? other.value : other;
    return this.value > compareValue;
  }

  isGreaterThanOrEqual(other: Quantity | number): boolean {
    const compareValue = other instanceof Quantity ? other.value : other;
    return this.value >= compareValue;
  }

  isLessThan(other: Quantity | number): boolean {
    const compareValue = other instanceof Quantity ? other.value : other;
    return this.value < compareValue;
  }

  isLessThanOrEqual(other: Quantity | number): boolean {
    const compareValue = other instanceof Quantity ? other.value : other;
    return this.value <= compareValue;
  }

  // ==================== BUSINESS RULES ====================

  isZero(): boolean {
    return this.value === 0;
  }

  isPositive(): boolean {
    return this.value > 0;
  }

  isMinimum(): boolean {
    return this.value === Quantity.MIN_QUANTITY;
  }

  isMaximum(): boolean {
    return this.value === Quantity.MAX_QUANTITY;
  }

  isBulkOrder(): boolean {
    return this.value >= Quantity.BULK_THRESHOLD;
  }

  canAdd(amount: number): boolean {
    try {
      this.add(amount);
      return true;
    } catch {
      return false;
    }
  }

  canSubtract(amount: number): boolean {
    try {
      this.subtract(amount);
      return true;
    } catch {
      return false;
    }
  }

  canIncrement(amount: number = 1): boolean {
    return this.canAdd(amount);
  }

  canDecrement(amount: number = 1): boolean {
    return this.value - amount >= Quantity.MIN_QUANTITY;
  }

  // Business rule: Check if quantity is valid for checkout
  isValidForCheckout(): boolean {
    return this.value >= Quantity.MIN_QUANTITY && this.value <= Quantity.MAX_QUANTITY;
  }

  // Business rule: Check if quantity requires special handling
  requiresSpecialHandling(): boolean {
    return this.isBulkOrder();
  }

  // ==================== CONVERSIONS & FORMATTING ====================

  getValue(): number {
    return this.value;
  }

  toNumber(): number {
    return this.value;
  }

  toString(): string {
    return this.value.toString();
  }

  toDisplayString(): string {
    if (this.value === 0) {
      return 'None';
    }
    if (this.value === 1) {
      return '1 item';
    }
    return `${this.value} items`;
  }

  // Format with unit
  toUnitString(unit: string, pluralUnit?: string): string {
    if (this.value === 0) {
      return `0 ${pluralUnit || unit + 's'}`;
    }
    if (this.value === 1) {
      return `1 ${unit}`;
    }
    return `${this.value} ${pluralUnit || unit + 's'}`;
  }

  // ==================== UTILITY METHODS ====================

  // Calculate percentage of maximum
  getPercentageOfMax(): number {
    return (this.value / Quantity.MAX_QUANTITY) * 100;
  }

  // Get remaining capacity to max
  getRemainingToMax(): Quantity {
    return new Quantity(Quantity.MAX_QUANTITY - this.value);
  }

  // Check if can add specific amount without exceeding max
  hasCapacityFor(amount: number): boolean {
    return this.value + amount <= Quantity.MAX_QUANTITY;
  }

  // Split quantity into batches
  splitIntoBatches(batchSize: number): Quantity[] {
    if (batchSize <= 0) {
      throw new InvalidQuantityException('Batch size must be positive');
    }

    const batches: Quantity[] = [];
    let remaining = this.value;

    while (remaining > 0) {
      const currentBatch = Math.min(remaining, batchSize);
      batches.push(new Quantity(currentBatch));
      remaining -= currentBatch;
    }

    return batches;
  }

  // Calculate how many full batches
  getFullBatches(batchSize: number): number {
    if (batchSize <= 0) {
      throw new InvalidQuantityException('Batch size must be positive');
    }
    return Math.floor(this.value / batchSize);
  }

  // Get remainder after full batches
  getRemainder(batchSize: number): Quantity {
    if (batchSize <= 0) {
      throw new InvalidQuantityException('Batch size must be positive');
    }
    return new Quantity(this.value % batchSize);
  }

  // ==================== STATIC HELPER METHODS ====================

  static getMinQuantity(): number {
    return Quantity.MIN_QUANTITY;
  }

  static getMaxQuantity(): number {
    return Quantity.MAX_QUANTITY;
  }

  static getBulkThreshold(): number {
    return Quantity.BULK_THRESHOLD;
  }

  // Calculate total from array of quantities
  static sum(quantities: Quantity[]): Quantity {
    const total = quantities.reduce((sum, qty) => sum + qty.value, 0);
    return new Quantity(total);
  }

  // Find maximum from array
  static max(quantities: Quantity[]): Quantity {
    if (quantities.length === 0) {
      throw new EmptyArrayOperationException('Cannot find max of empty array');
    }
    const maxValue = Math.max(...quantities.map((q) => q.value));
    return new Quantity(maxValue);
  }

  // Find minimum from array
  static min(quantities: Quantity[]): Quantity {
    if (quantities.length === 0) {
      throw new EmptyArrayOperationException('Cannot find min of empty array');
    }
    const minValue = Math.min(...quantities.map((q) => q.value));
    return new Quantity(minValue);
  }

  // Average of quantities
  static average(quantities: Quantity[]): Quantity {
    if (quantities.length === 0) {
      throw new EmptyArrayOperationException('Cannot calculate average of empty array');
    }
    const sum = Quantity.sum(quantities).value;
    return new Quantity(Math.floor(sum / quantities.length));
  }
}
