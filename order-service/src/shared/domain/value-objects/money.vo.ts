/**
 * Value Object: Money
 * Internal storage is strictly native BigInt (Cents).
 * Aligns with PostgreSQL BIGINT and eliminates all IEEE-754 floating-point risks.
 */
export class Money {
  private readonly _cents: bigint;
  private readonly _currency: string;

  private constructor(cents: bigint, currency: string = 'EGP') {
    this.validate(cents, currency);
    this._cents = cents;
    this._currency = currency;
  }

  // ==================== FACTORY METHODS ====================

  static fromDecimal(amount: number, currency: string = 'EGP'): Money {
    // Math.round handles the float to nearest integer before converting to BigInt
    return new Money(BigInt(Math.round(amount * 100)), currency);
  }

  static fromCents(cents: number | bigint, currency: string = 'EGP'): Money {
    return new Money(BigInt(cents), currency);
  }

  static zero(currency: string = 'EGP'): Money {
    return new Money(0n, currency);
  }

  // ==================== VALIDATION ====================

  private validate(cents: bigint, currency: string): void {
    if (cents < 0n) throw new Error('Money amount cannot be negative');
    if (!/^[A-Z]{3}$/.test(currency)) {
      throw new Error('Invalid ISO 4217 currency code');
    }
  }

  // ==================== QUERIES ====================

  /** Use this for DB Persistence (Prisma BigInt) */
  get cents(): bigint {
    return this._cents;
  }

  /** Use this for UI/API display (19.99) */
  get decimal(): number {
    return Number(this.cents) / 100;
  }

  get currency(): string {
    return this._currency;
  }

  // ==================== ARITHMETIC ====================

  add(other: Money): Money {
    this.ensureSameCurrency(other);
    return new Money(this._cents + other._cents, this._currency);
  }

  subtract(other: Money): Money {
    this.ensureSameCurrency(other);
    const result = this._cents - other._cents;
    if (result < 0n) throw new Error('Insufficient funds for subtraction');
    return new Money(result, this._currency);
  }

  multiply(multiplier: number): Money {
    // Convert multiplier to a scaled BigInt to maintain precision during math
    const multiplierScaled = BigInt(Math.round(multiplier * 100));
    return new Money((this._cents * multiplierScaled) / 100n, this._currency);
  }

  percentage(percent: number): Money {
    return this.multiply(percent / 100);
  }

  // ==================== COMPARISON ====================

  equals(other: Money): boolean {
    return (
      other instanceof Money && this._cents === other._cents && this._currency === other._currency
    );
  }

  isGreaterThan(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this._cents > other._cents;
  }

  isGreaterThanOrEqual(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this._cents >= other._cents;
  }

  isLessThan(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this._cents < other._cents;
  }

  isLessThanOrEqual(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this._cents <= other._cents;
  }

  isZero(): boolean {
    return this._cents === 0n;
  }

  divide(divisor: number): Money {
    if (divisor === 0) throw new Error('Cannot divide by zero');
    return new Money(this._cents / BigInt(divisor), this._currency);
  }

  // ==================== INTERNAL ====================

  toString(): string {
    return `${this.currency} ${this.decimal.toFixed(2)}`;
  }

  toJSON() {
    return {
      amount: this.cents.toString(), // BigInt must be stringified for JSON compatibility
      decimal: this.decimal,
      currency: this.currency,
    };
  }

  private ensureSameCurrency(other: Money): void {
    if (this._currency !== other._currency) {
      throw new Error(`Currency mismatch: ${this._currency} vs ${other._currency}`);
    }
  }
}
