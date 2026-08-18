export class UsageLimits {
  private constructor(
    private readonly _maxTotal: number | null,
    private readonly _maxPerCustomer: number,
    private readonly _currentCount: number,
  ) {
    this.validate();
  }

  static create(maxTotal: number | null, maxPerCustomer: number = 1): UsageLimits {
    return new UsageLimits(maxTotal, maxPerCustomer, 0);
  }

  static rehydrate(maxTotal: number | null, maxPerCustomer: number, currentCount: number): UsageLimits {
    return new UsageLimits(maxTotal, maxPerCustomer, currentCount);
  }

  private validate(): void {
    if (this._maxTotal !== null && this._maxTotal <= 0) {
      throw new Error('Maximum total uses must be greater than zero');
    }
    if (this._maxPerCustomer <= 0) {
      throw new Error('Maximum uses per customer must be greater than zero');
    }
    if (this._currentCount < 0) {
      throw new Error('Current usage count cannot be negative');
    }
  }

  hasAvailableUses(): boolean {
    if (this._maxTotal === null) return true;
    return this._currentCount < this._maxTotal;
  }

  customerCanUse(customerUsageCount: number): boolean {
    return customerUsageCount < this._maxPerCustomer;
  }

  get maxTotal(): number | null { return this._maxTotal; }
  get maxPerCustomer(): number { return this._maxPerCustomer; }
  get currentCount(): number { return this._currentCount; }
}
