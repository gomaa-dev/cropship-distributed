export class ValidityWindow {
  private constructor(
    private readonly _validFrom: Date,
    private readonly _validUntil: Date,
  ) {
    this.validate();
  }

  static create(validFrom: Date, validUntil: Date): ValidityWindow {
    return new ValidityWindow(validFrom, validUntil);
  }

  private validate(): void {
    if (this._validUntil <= this._validFrom) {
      throw new Error('Valid until date must be after valid from date');
    }
  }

  isWithinWindow(now: Date): boolean {
    return now >= this._validFrom && now <= this._validUntil;
  }

  get validFrom(): Date { return this._validFrom; }
  get validUntil(): Date { return this._validUntil; }
}
