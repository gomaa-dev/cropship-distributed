// ================================================================
// STOCK LEVEL VALUE OBJECT WITH REORDER POINT
// ================================================================

import { InvalidStockLevelException, InsufficientStockException, MaxStockExceededException, MinStockViolationException, InvalidStockOperationException } from '../../domain/exceptions/product.exceptions';

export class StockLevel {
  private readonly current: number; // Physical items on shelf
  private readonly reserved: number; // Items held for pending orders
  private readonly min: number; // Safety stock (emergency buffer)
  private readonly max: number | null;
  private readonly reorderPoint: number; // When to trigger replinishing items

  private constructor(
    current: number,
    reserved: number,
    min: number,
    max: number | null,
    reorderPoint: number,
  ) {
    this.current = current;
    this.reserved = reserved;
    this.min = min;
    this.max = max;
    this.reorderPoint = reorderPoint;
    this.validate();
  }

  static create(data: {
    current: number;
    reserved?: number;
    min: number;
    max: number | null;
    reorderPoint?: number; // Optional, defaults to min if not provided
  }): StockLevel {
    const reorderPoint = data.reorderPoint ?? data.min;
    return new StockLevel(data.current, data.reserved ?? 0, data.min, data.max, reorderPoint);
  }

  /**
   * Calculate reorder point based on lead time and daily sales
   * “At what stock level should I reorder so I don’t run out before new stock arrives? (restocking sign)
   * waiting time between reordering and receiving stock(availablity of item in inventory)
   * Formula: (dailySales × leadTimeDays) + safetyStock
   */
  static createWithLeadTime(data: {
    current: number;
    reserved?: number;
    min: number;
    max: number | null;
    dailySales: number;
    leadTimeDays: number;
  }): StockLevel {
    const reorderPoint = data.dailySales * data.leadTimeDays + data.min;
    return new StockLevel(data.current, data.reserved ?? 0, data.min, data.max, reorderPoint);
  }

  private validate(): void {
    if (this.min < 0) {
      throw new InvalidStockLevelException({ message: 'Minimum stock cannot be negative' });
    }

    if (this.reorderPoint < this.min) {
      throw new InvalidStockLevelException({ message: 'Reorder point cannot be less than minimum stock' });
    }

    if (this.max !== null) {
      if (this.max < this.min) {
        throw new InvalidStockLevelException({ message: 'Maximum stock cannot be less than minimum stock' });
      }
      if (this.reorderPoint > this.max) {
        throw new InvalidStockLevelException({ message: 'Reorder point cannot exceed maximum stock' });
      }
      if (this.current > this.max) {
        throw new InvalidStockLevelException({ message: 'Current stock cannot exceed maximum stock' });
      }
    }

    if (this.current < 0) throw new InvalidStockLevelException({ message: 'Physical stock cannot be negative' });
    if (this.reserved < 0) throw new InvalidStockLevelException({ message: 'Reserved stock cannot be negative' });
    if (this.getAvailable() < 0)
      throw new InsufficientStockException({ message: 'Insufficient available stock (Reserved exceeds Physical)' });
  }

  add(quantity: number): StockLevel {
    if (quantity <= 0) throw new InvalidStockLevelException({ message: 'Quantity to add must be positive' });

    const newCurrent = this.current + quantity;
    if (this.max !== null && newCurrent > this.max) {
      throw new MaxStockExceededException({ message: `Adding ${quantity} would exceed maximum stock of ${this.max}` });
    }
    if (newCurrent < this.min) {
      throw new MinStockViolationException({ message: `Adding ${quantity} would not meet minimum stock of ${this.min}` });
    }
    return new StockLevel(newCurrent, this.reserved, this.min, this.max, this.reorderPoint);
  }

  remove(quantity: number): StockLevel {
    if (quantity <= 0) throw new InvalidStockLevelException({ message: 'Quantity must be positive' });

    if (quantity > this.getAvailable()) {
      throw new InsufficientStockException({
        message: `Cannot remove ${quantity}. ${
          this.reserved
        } units are reserved. Only ${this.getAvailable()} available.`,
      });
    }

    const newCurrent = this.current - quantity;

    if (newCurrent < this.min) {
      throw new MinStockViolationException({ message: `Drops below min stock of ${this.min}` });
    }

    return new StockLevel(newCurrent, this.reserved, this.min, this.max, this.reorderPoint);
  }

  updateLimits(min: number, max: number | null, reorderPoint?: number): StockLevel {
    const newReorderPoint = reorderPoint ?? this.reorderPoint;
    return new StockLevel(this.current, this.reserved, min, max, newReorderPoint);
  }

  reserve(quantity: number): StockLevel {
    if (quantity <= 0) throw new InvalidStockLevelException({ message: 'Reserve quantity must be positive' });
    if (quantity > this.getAvailable()) {
      throw new InsufficientStockException({ message: `Insufficient available stock. Available: ${this.getAvailable()}` });
    }
    return new StockLevel(
      this.current,
      this.reserved + quantity,
      this.min,
      this.max,
      this.reorderPoint,
    );
  }

  confirmReservation(quantity: number): StockLevel {
    if (quantity > this.reserved) throw new InvalidStockOperationException({ message: 'Cannot confirm more than reserved' });
    return new StockLevel(
      this.current - quantity,
      this.reserved - quantity,
      this.min,
      this.max,
      this.reorderPoint,
    );
  }

  cancelReservation(quantity: number): StockLevel {
    if (quantity > this.reserved) throw new InvalidStockOperationException({ message: 'Cannot cancel more than reserved' });
    return new StockLevel(
      this.current,
      this.reserved - quantity,
      this.min,
      this.max,
      this.reorderPoint,
    );
  }

  getCurrent(): number {
    return this.current;
  }

  getMin(): number {
    return this.min;
  }

  getMax(): number | null {
    return this.max;
  }

  getReorderPoint(): number {
    return this.reorderPoint;
  }

  isInStock(): boolean {
    return this.current > 0;
  }

  isOutOfStock(): boolean {
    return this.current === 0;
  }

  /**
   * Check if stock has reached critical safety level
   * This is your emergency buffer - stock is dangerously low!
   */
  isLow(): boolean {
    return this.current <= this.min && this.current > 0;
  }

  /**
   * Check if stock has reached reorder point
   * This is when you should place a new order with your supplier
   * Triggers BEFORE you hit minimum stock
   */
  needsReorder(): boolean {
    return this.current <= this.reorderPoint;
  }

  /**
   * Get the stock status for display/reporting
   */
  getStockStatus(): 'OUT_OF_STOCK' | 'CRITICAL' | 'REORDER' | 'NORMAL' {
    if (this.isOutOfStock()) return 'OUT_OF_STOCK';
    if (this.isLow()) return 'CRITICAL';
    if (this.needsReorder()) return 'REORDER';
    return 'NORMAL';
  }

  /**
   * Calculate how much to order to reach optimal stock level
   * Typically orders up to max, or a calculated economic order quantity
   */
  getReorderQuantity(): number {
    if (!this.needsReorder()) return 0;
    if (this.max === null) {
      // Without a max, suggest ordering enough to get above reorder point
      // This is a simple heuristic - in reality you'd use EOQ formula
      return this.reorderPoint - this.current;
    }
    return this.max - this.current;
  }

  getAvailabilityPercentage(): number {
    if (this.max === null) {
      return this.current > 0 ? 100 : 0;
    }
    return (this.current / this.max) * 100;
  }

  equals(other: StockLevel): boolean {
    return (
      this.current === other.current &&
      this.min === other.min &&
      this.max === other.max &&
      this.reorderPoint === other.reorderPoint
    );
  }

  getAvailable(): number {
    return this.current - this.reserved;
  }

  canRemove(quantity: number): boolean {
    return quantity > 0 && quantity <= this.getAvailable();
  }

  getReserved(): number {
    return this.reserved;
  }
}

