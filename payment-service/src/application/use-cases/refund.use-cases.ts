import { Injectable, Inject } from '@nestjs/common';
import { IPaymentRepository } from '../../domain/contracts/payment.repository.interface';

@Injectable()
export class InitiateRefundUseCase {
  constructor(@Inject('IPaymentRepository') private readonly paymentRepo: IPaymentRepository) {}
  async execute(dto: any): Promise<void> {}
}

@Injectable()
export class CompleteRefundUseCase {
  constructor(@Inject('IPaymentRepository') private readonly paymentRepo: IPaymentRepository) {}
  async execute(dto: any): Promise<void> {}
}

@Injectable()
export class RejectRefundUseCase {
  constructor(@Inject('IPaymentRepository') private readonly paymentRepo: IPaymentRepository) {}
  async execute(dto: any): Promise<void> {}
}

