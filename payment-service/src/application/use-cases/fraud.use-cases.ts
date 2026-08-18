import { Injectable } from '@nestjs/common';

@Injectable()
export class FraudDetectionService {
  async detectFraud(paymentId: string): Promise<boolean> {
    return false;
  }
}

@Injectable()
export class CustomerSpendingPatternService {
  async analyzePattern(customerId: string): Promise<any> {
    return {};
  }
}
