import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IPaymentTransactionRepository } from '../../../domain/contracts/payment-transaction.repository.interface';
import { PaymentTransaction } from '../../../domain/aggregates/entities/payment-transaction.entity';
import { PaymentId } from '@shared/domain/value-object/payment-id.vo';
import { ManualPaymentMethodType } from '../../../domain/enums/manual-payment-method-type.enum';

@Injectable()
export class PrismaPaymentTransactionRepository implements IPaymentTransactionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(transaction: PaymentTransaction): Promise<void> {
    const persistence = transaction.toPersistence();
    await this.prisma.paymentTransactionEntity.upsert({
      where: { 
        paymentId_type: {
          paymentId: persistence.paymentId,
          type: persistence.type
        }
      },
      update: {
        method: persistence.method,
        walletPhone: persistence.walletPhone,
        instapayAddress: persistence.instapayAddress,
        senderName: persistence.senderName,
        screenshotUrls: persistence.screenshotUrls,
        reference: persistence.reference,
        submittedAt: persistence.submittedAt,
      },
      create: {
        id: persistence.id,
        paymentId: persistence.paymentId,
        type: persistence.type,
        method: persistence.method,
        walletPhone: persistence.walletPhone,
        instapayAddress: persistence.instapayAddress,
        senderName: persistence.senderName,
        screenshotUrls: persistence.screenshotUrls,
        reference: persistence.reference,
        submittedAt: persistence.submittedAt,
      },
    });
  }

  async findByPaymentId(paymentId: PaymentId): Promise<PaymentTransaction | null> {
    const raw = await this.prisma.paymentTransactionEntity.findFirst({
      where: { paymentId: paymentId.toString() },
      orderBy: { submittedAt: 'desc' }
    });

    if (!raw) return null;

    return PaymentTransaction.rehydrate({
      id: raw.id,
      paymentId: raw.paymentId,
      type: raw.type as any, // Will be fixed by prisma types
      method: raw.method as ManualPaymentMethodType,
      walletPhone: raw.walletPhone,
      instapayAddress: raw.instapayAddress,
      senderName: raw.senderName,
      screenshotUrls: raw.screenshotUrls,
      reference: raw.reference,
      submittedAt: raw.submittedAt,
    });
  }
}


