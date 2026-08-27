import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { OrderStatus } from '@shared/domain/enums/prisma-enums';
import { OrderWithRelations } from '../../mappers/order-persistence.mapper';

@Injectable()
export class OrderQueryRepository {
  private readonly includeAll = {
    items: true,
    statusHistory: {
      orderBy: { createdAt: 'asc' },
    },
    refunds: true,
    customer: {
      include: {
        user: true,
      },
    },
  } as const;

  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<OrderWithRelations | null> {
    return this.prisma.orderEntity.findUnique({
      where: { id },
      include: this.includeAll,
    }) as Promise<OrderWithRelations | null>;
  }

  async findByIdempotencyKey(key: string): Promise<OrderWithRelations | null> {
    return this.prisma.orderEntity.findFirst({
      where: { idempotencyKey: key },
      include: this.includeAll,
    }) as Promise<OrderWithRelations | null>;
  }

  async findByCustomerId(
    customerId: string,
    skip: number = 0,
    take: number = 10,
    status?: OrderStatus,
  ): Promise<[OrderWithRelations[], number]> {
    const where = { customerId, status, deletedAt: null };
    return Promise.all([
      this.prisma.orderEntity.findMany({
        where,
        include: this.includeAll,
        orderBy: { orderDate: 'desc' },
        skip,
        take,
      }) as Promise<OrderWithRelations[]>,
      this.prisma.orderEntity.count({ where }),
    ]);
  }

  async findAll(filters: any, skip: number = 0, take: number = 10): Promise<[OrderWithRelations[], number]> {
    const where = { ...filters, deletedAt: null };
    return Promise.all([
      this.prisma.orderEntity.findMany({
        where,
        include: this.includeAll,
        orderBy: { orderDate: 'desc' },
        skip,
        take,
      }) as Promise<OrderWithRelations[]>,
      this.prisma.orderEntity.count({ where }),
    ]);
  }
}
