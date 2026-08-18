import { Injectable, Inject } from '@nestjs/common';
import { IPaymentRepository } from '../../domain/contracts/payment.repository.interface';

@Injectable()
export class ProcessPaymentSaga {
  constructor(@Inject('IPaymentRepository') private readonly paymentRepo: IPaymentRepository) {}
  
  async execute(orderId: string, amount: number): Promise<void> {
    // Saga implementation
  }
}

