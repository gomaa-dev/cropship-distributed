import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { Payment, PaymentProps, PaymentPersistenceProps } from '../../../domain/aggregates/payment.aggregate';
import { PaymentId } from '@shared/domain/value-object/payment-id.vo';
import { PaymentPersistenceMapper, PaymentWithRelations } from '../mappers/payment-persistence.mapper';
import { PaymentPersistenceStrategy } from '../payment.persistence-strategy';

@Injectable()
export class PaymentRepository
  extends BaseRepository<Payment, PaymentProps, PaymentPersistenceProps, PaymentPersistenceStrategy>
  implements IPaymentRepository
{
  private readonly includeRelations = {
    transactions: {
      orderBy: { submittedAt: 'asc' },
    },
    auditEntries: {
      orderBy: { createdAt: 'asc' },
    },
    refunds: {
      orderBy: { initiatedAt: 'asc' },
    },
  } as const;

  constructor(prisma: PrismaService, strategy: PaymentPersistenceStrategy) {
    super(prisma, strategy, 'paymentEntity');
  }

  protected trackState(payment: Payment): void {
    const persistenceProps = PaymentPersistenceMapper.toPersistence(payment);
    this.snapshots.set(payment, persistenceProps);
  }

  override async save(payment: Payment): Promise<void> {
    await super.save(payment);
  }

  protected override async getUpdateContext(id: string, tx: PrismaClient) {
    const existing = await tx.paymentEntity.findUnique({
      where: { id },
      select: { 
        transactions: { select: { id: true } },
        auditEntries: { select: { id: true } },
        refunds: { select: { id: true } }
      },
    });
    const existingTransactionIds = existing?.transactions.map((t) => t.id) ?? [];
    const existingAuditIds = existing?.auditEntries.map((a) => a.id) ?? [];
    const existingRefundIds = existing?.refunds.map((r) => r.id) ?? [];
    return [existingTransactionIds, existingAuditIds, existingRefundIds];
  }

  async findById(id: PaymentId): Promise<Payment | null> {
    const raw = await this.prisma.paymentEntity.findUnique({
      where: { id: id.toString() },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const payment = PaymentPersistenceMapper.toDomain(raw as PaymentWithRelations);
    this.trackState(payment);
    return payment;
  }

  async findByOrderId(orderId: string): Promise<Payment | null> {
    const raw = await this.prisma.paymentEntity.findUnique({
      where: { orderId },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const payment = PaymentPersistenceMapper.toDomain(raw as PaymentWithRelations);
    this.trackState(payment);
    return payment;
  }
}



