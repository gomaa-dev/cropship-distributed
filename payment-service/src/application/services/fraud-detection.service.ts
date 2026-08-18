import { Injectable } from '@nestjs/common';
import { CustomerSpendingPatternService } from './customer-spending-pattern.service';
import { Money } from '@shared/domain/value-object/money.vo';
import { FraudRiskScore } from '../../domain/aggregates/value-objects/fraud-risk-score.vo';

@Injectable()
export class FraudDetectionService {
  constructor(private readonly spendingPatternService: CustomerSpendingPatternService) {}

  async evaluate(customerId: string, amount: Money): Promise<FraudRiskScore> {
    const average = await this.spendingPatternService.getAverageAmount(customerId);
    
    if (average === 0n) {
      return FraudRiskScore.create(0, false);
    }

    const isAnomaly = amount.cents > average * 3n; // 3x average detection
    return FraudRiskScore.create(isAnomaly ? 100 : 0, isAnomaly);
  }
}
