import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IPaymentRepository } from '../../domain/contracts/payment.repository.interface';
import { PAYMENT_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { Payment } from '../../domain/aggregates/payment.aggregate';
import { PaymentId } from '@shared/domain/value-object/payment-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class RequestManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { orderId: string; amountCents: number; currency?: string }): Promise<Payment> {
    const payment = Payment.create({
      orderId: dto.orderId,
      customerId: 'unknown',
      amount: Money.fromCents(dto.amountCents, dto.currency || 'USD'),
    });
    payment.requestManualPayment('system', new Date(), 'unknown');
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class SubmitManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; transactionReference?: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(PaymentId.fromString(dto.paymentId));
    if (!payment) throw new NotFoundException('Payment not found');
    payment.submitManualPayment({} as any, false);
    
    
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class ConfirmManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(PaymentId.fromString(dto.paymentId));
    if (!payment) throw new NotFoundException('Payment not found');
    payment.confirmManualPayment('system');
    
    
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class RejectManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; reason?: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(PaymentId.fromString(dto.paymentId));
    if (!payment) throw new NotFoundException('Payment not found');
    payment.rejectManualPayment({ reason: dto.reason || 'No reason provided', adminId: 'system' });
    
    
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class SubmitRemainingPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; amountCents: number }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(PaymentId.fromString(dto.paymentId));
    if (!payment) throw new NotFoundException('Payment not found');
    
    
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class ConfirmRemainingPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(PaymentId.fromString(dto.paymentId));
    if (!payment) throw new NotFoundException('Payment not found');
    
    
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class RejectRemainingPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; reason?: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(PaymentId.fromString(dto.paymentId));
    if (!payment) throw new NotFoundException('Payment not found');
    
    
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class UploadPaymentScreenshotUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; screenshotUrl: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(PaymentId.fromString(dto.paymentId));
    if (!payment) throw new NotFoundException('Payment not found');
    
    await this.paymentRepo.save(payment);
    return payment;
  }
}






