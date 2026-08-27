import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { IRefundRequestRepository } from '../../../domain/contracts/refund-request.repository.interface';
import { RefundRequest, RefundRequestProps } from '../../domain/aggregates/refund-request.entity';
import { RefundRequestId } from '@shared/domain/value-object/refund-request-id.vo';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { RefundRequestPersistenceMapper, RefundRequestPersistenceProps } from '../../mappers/refund-request-persistence.mapper';
import { RefundRequestPersistenceStrategy } from '../../persistence/strategies/refund-request-persistence.strategy';
import { RefundRequestStatus, RefundReasonCategory } from '@shared/domain/enums';

@Injectable()
export class RefundRequestRepository
  extends BaseRepository<RefundRequest, RefundRequestProps, RefundRequestPersistenceProps, RefundRequestPersistenceStrategy>
  implements IRefundRequestRepository
{
  constructor(prisma: PrismaService, strategy: RefundRequestPersistenceStrategy) {
    super(prisma, strategy, 'refundRequestEntity');
  }

  protected trackState(refundRequest: RefundRequest): void {
    const persistenceProps = RefundRequestPersistenceMapper.toPersistence(refundRequest);
    this.snapshots.set(refundRequest, persistenceProps);
  }

  async findById(id: RefundRequestId): Promise<RefundRequest | null> {
    const raw = await this.prisma.refundRequestEntity.findUnique({
      where: { id: id.value },
    });

    if (!raw) return null;

    const persistenceProps: RefundRequestPersistenceProps = {
      ...raw,
      status: raw.status as RefundRequestStatus,
      reasonCategory: raw.reasonCategory as RefundReasonCategory,
    };

    const refundRequest = RefundRequestPersistenceMapper.toDomain(persistenceProps);
    this.trackState(refundRequest);
    return refundRequest;
  }

  async findByOrderId(orderId: OrderId): Promise<RefundRequest[]> {
    const raw = await this.prisma.refundRequestEntity.findMany({
      where: { orderId: orderId.value },
      orderBy: { createdAt: 'desc' },
    });

    return raw.map(item => {
      const persistenceProps: RefundRequestPersistenceProps = {
        ...item,
        status: item.status as RefundRequestStatus,
        reasonCategory: item.reasonCategory as RefundReasonCategory,
      };
      const domain = RefundRequestPersistenceMapper.toDomain(persistenceProps);
      this.trackState(domain);
      return domain;
    });
  }

  async findPendingByOrderId(orderId: OrderId): Promise<RefundRequest[]> {
    const raw = await this.prisma.refundRequestEntity.findMany({
      where: { 
        orderId: orderId.value,
        status: RefundRequestStatus.PENDING as any
      },
    });

    return raw.map(item => {
      const persistenceProps: RefundRequestPersistenceProps = {
        ...item,
        status: item.status as RefundRequestStatus,
        reasonCategory: item.reasonCategory as RefundReasonCategory,
      };
      const domain = RefundRequestPersistenceMapper.toDomain(persistenceProps);
      this.trackState(domain);
      return domain;
    });
  }
}


