import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IPaymentRepository } from '../../domain/contracts/payment.repository.interface';
import { PAYMENT_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { Payment } from '../../domain/aggregates/payment.aggregate';
import { Money } from '../../domain/value-objects/money.vo';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class RequestManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { orderId: string; amountCents: number; currency?: string }): Promise<Payment> {
    const payment = new Payment({
      id: uuidv4(),
      orderId: dto.orderId,
      amount: new Money({ amount: dto.amountCents, currency: dto.currency || 'USD' }),
      status: 'MANUAL_PENDING',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    payment.requestManualPayment();
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class SubmitManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; transactionReference?: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(dto.paymentId);
    if (!payment) throw new NotFoundException('Payment not found');
    payment.submitManualPayment();
    payment.status = 'MANUAL_SUBMITTED';
    (payment as any).updatedAt = new Date();
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class ConfirmManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(dto.paymentId);
    if (!payment) throw new NotFoundException('Payment not found');
    payment.confirmManualPayment();
    payment.status = 'COMPLETED';
    (payment as any).updatedAt = new Date();
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class RejectManualPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; reason?: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(dto.paymentId);
    if (!payment) throw new NotFoundException('Payment not found');
    payment.rejectManualPayment();
    payment.status = 'REJECTED';
    (payment as any).updatedAt = new Date();
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class SubmitRemainingPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; amountCents: number }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(dto.paymentId);
    if (!payment) throw new NotFoundException('Payment not found');
    payment.status = 'REMAINING_SUBMITTED';
    (payment as any).updatedAt = new Date();
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class ConfirmRemainingPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(dto.paymentId);
    if (!payment) throw new NotFoundException('Payment not found');
    payment.status = 'COMPLETED';
    (payment as any).updatedAt = new Date();
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class RejectRemainingPaymentUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; reason?: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(dto.paymentId);
    if (!payment) throw new NotFoundException('Payment not found');
    payment.status = 'REMAINING_REJECTED';
    (payment as any).updatedAt = new Date();
    await this.paymentRepo.save(payment);
    return payment;
  }
}

@Injectable()
export class UploadPaymentScreenshotUseCase {
  constructor(@Inject(PAYMENT_REPO_TOKEN) private readonly paymentRepo: IPaymentRepository) {}

  async execute(dto: { paymentId: string; screenshotUrl: string }): Promise<Payment> {
    const payment = await this.paymentRepo.findById(dto.paymentId);
    if (!payment) throw new NotFoundException('Payment not found');
    (payment as any).updatedAt = new Date();
    await this.paymentRepo.save(payment);
    return payment;
  }
}


