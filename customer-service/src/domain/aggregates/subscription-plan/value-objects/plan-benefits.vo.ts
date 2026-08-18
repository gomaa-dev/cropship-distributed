import { InvalidBenefitException } from '../../../domain/exceptions/customer.exceptions';

export class PlanBenefits {
  private constructor(private readonly _benefits: string[]) {
    this.validateInvariants();
  }

  static fromArray(benefits: string[]): PlanBenefits {
    return new PlanBenefits(benefits);
  }

  static empty(): PlanBenefits {
    return new PlanBenefits([]);
  }

  private validateInvariants(): void {
    if (!Array.isArray(this._benefits)) {
      throw new InvalidBenefitException({ type: typeof this._benefits });
    }

    this._benefits.forEach((benefit) => {
      if (typeof benefit !== 'string') {
        throw new InvalidBenefitException({ type: typeof benefit });
      }
      if (benefit.trim().length === 0) {
        throw new InvalidBenefitException({ empty: true });
      }
      if (benefit.length > 200) {
        throw new InvalidBenefitException({ length: benefit.length, max: 200 });
      }
    });

    if (this._benefits.length > 20) {
      throw new InvalidBenefitException({ count: this._benefits.length, max: 20 });
    }
  }

  add(benefit: string): PlanBenefits {
    const trimmed = benefit.trim();
    if (trimmed.length === 0) {
      throw new InvalidBenefitException({ empty: true });
    }
    if (this._benefits.includes(trimmed)) {
      return this;
    }
    return new PlanBenefits([...this._benefits, trimmed]);
  }

  remove(benefit: string): PlanBenefits {
    const newBenefits = this._benefits.filter((b) => b !== benefit);
    if (newBenefits.length === this._benefits.length) {
      return this;
    }
    return new PlanBenefits(newBenefits);
  }

  includes(benefit: string): boolean {
    return this._benefits.includes(benefit);
  }

  get count(): number {
    return this._benefits.length;
  }

  get isEmpty(): boolean {
    return this._benefits.length === 0;
  }

  get asArray(): ReadonlyArray<string> {
    return [...this._benefits];
  }

  equals(other: PlanBenefits): boolean {
    if (this.count !== other.count) return false;
    return this._benefits.every((b) => other.includes(b));
  }
}

