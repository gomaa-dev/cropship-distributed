import { InvalidLoyaltyPointsAmountException, InsufficientLoyaltyPointsException } from '../../../domain/exceptions/customer.exceptions';

export class LoyaltyPoints {
  // Use the underscore prefix for the internal storage
  private constructor(private readonly _points: number) {
    this.validate();
  }

  private validate() {
    // Access via _points internally
    if (this._points < 0) {
      throw new InvalidLoyaltyPointsAmountException({ points: this._points });
    }
  }

  static fromNumber(points: number): LoyaltyPoints {
    return new LoyaltyPoints(points);
  }

  static zero(): LoyaltyPoints {
    return new LoyaltyPoints(0);
  }

  // ==================== GETTER ====================
  // This allows external users to call 'loyalty.points'
  get points(): number {
    return this._points;
  }

  // ==================== IMMUTABLE OPERATIONS ====================

  add(amount: number): LoyaltyPoints {
    if (amount <= 0) throw new InvalidLoyaltyPointsAmountException({ amount });
    // We return a NEW instance (Value Objects are immutable)
    return new LoyaltyPoints(this._points + amount);
  }

  subtract(amount: number): LoyaltyPoints {
    if (amount <= 0) throw new InvalidLoyaltyPointsAmountException({ amount });
    if (amount > this._points) {
      throw new InsufficientLoyaltyPointsException({
        available: this._points,
        required: amount,
      });
    }
    return new LoyaltyPoints(this._points - amount);
  }

  calculateValueCents(amount: number): number {
    if (amount <= 0) throw new InvalidLoyaltyPointsAmountException({ amount });
    const CENTS_PER_POINT = 1;
    return Math.round(amount * CENTS_PER_POINT);
  }

  canRedeem(amount: number): boolean {
    return amount > 0 && amount <= this._points;
  }

  get isZero(): boolean {
    // Changed to a getter as per your new rule
    return this._points === 0;
  }
}

