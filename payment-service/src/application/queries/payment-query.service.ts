import { Injectable, Inject } from '@nestjs/common';
import { IPaymentReadRepository } from '../../domain/contracts/payment-read.repository.interface';
import { PAYMENT_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class PaymentQueryService {
  constructor(
    @Inject(PAYMENT_READ_REPO_TOKEN)
    private readonly paymentReadRepo: IPaymentReadRepository,
  ) {}
  
  async getPayment(id: string): Promise<any | null> {
    return this.paymentReadRepo.getPayment(id);
  }
}

