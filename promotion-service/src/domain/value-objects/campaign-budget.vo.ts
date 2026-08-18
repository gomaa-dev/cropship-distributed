import { Money } from '@shared/domain/value-object/money.vo';

export class CampaignBudget {
  private constructor(
    private readonly _totalBudget: Money | null,
    private readonly _spentBudget: Money,
  ) {
    this.validate();
  }

  static create(totalBudget: Money | null): CampaignBudget {
    return new CampaignBudget(totalBudget, Money.zero(totalBudget?.currency ?? 'EGP'));
  }

  static rehydrate(totalBudget: Money | null, spentBudget: Money): CampaignBudget {
    return new CampaignBudget(totalBudget, spentBudget);
  }

  private validate(): void {
    if (this._totalBudget && this._spentBudget.currency !== this._totalBudget.currency) {
      throw new Error('Spent budget currency must match total budget currency');
    }
  }

  isExhausted(): boolean {
    if (this._totalBudget === null) return false;
    return this._spentBudget.cents >= this._totalBudget.cents;
  }

  canAfford(amount: Money): boolean {
    if (this._totalBudget === null) return true;
    const projectedSpentCents = this._spentBudget.cents + amount.cents;
    return projectedSpentCents <= this._totalBudget.cents;
  }

  remainingBudget(): Money | null {
    if (this._totalBudget === null) return null;
    return this._totalBudget.subtract(this._spentBudget);
  }

  get totalBudget(): Money | null { return this._totalBudget; }
  get spentBudget(): Money { return this._spentBudget; }
}
