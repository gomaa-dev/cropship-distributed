export class FraudRiskScore {
  private constructor(
    private readonly score: number,
    private readonly requiresStepUp: boolean,
  ) {}

  static create(score: number, requiresStepUp: boolean): FraudRiskScore {
    return new FraudRiskScore(score, requiresStepUp);
  }

  get value(): number {
    return this.score;
  }

  get isStepUpRequired(): boolean {
    return this.requiresStepUp;
  }
}
