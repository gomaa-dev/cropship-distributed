import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { RefundHistoryResponseDto } from '../../application/dtos/responses/refund-history-response.dto';
import { RefundRequestAdminDetailDto } from '../../application/dtos/responses/refund-request-admin-detail.dto';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { RefundRequestStatus } from '../../domain/enums/refund-request-status.enum';
import { RefundReasonCategory } from '../../domain/enums/refund-reason-category.enum';
import { OrderNotFoundException, RefundRequestNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class RefundQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async findByOrderId(orderId: string): Promise<RefundHistoryResponseDto> {
    const order = await this.prisma.orderEntity.findUnique({
      where: { id: orderId },
      select: { finalAmount: true }
    });

    if (!order) {
      throw new OrderNotFoundException({ orderId });
    }

    const orderAny = order as any;
    const refundedAmount = orderAny.refundedAmount || 0n;

    const requests = await this.prisma.refundRequestEntity.findMany({
      where: { orderId },
      orderBy: { createdAt: 'desc' }
    });

    const currency = 'EGP'; // Should ideally come from order, but order.finalAmount is bigint

    return {
      items: requests.map(r => ({
        id: r.id,
        amount: Number(r.amount),
        amountFormatted: Money.fromCents(r.amount, currency).toString(),
        status: r.status as RefundRequestStatus,
        reasonCategory: r.reasonCategory as RefundReasonCategory,
        createdAt: r.createdAt.toISOString(),
      })),
      totalRefunded: Number(refundedAmount),
      totalRefundedFormatted: Money.fromCents(refundedAmount, currency).toString(),
      remainingRefundable: Number(order.finalAmount - refundedAmount),
      remainingRefundableFormatted: Money.fromCents(order.finalAmount - refundedAmount, currency).toString(),
    };
  }

  async findAllPaginated(params: {
    status?: RefundRequestStatus;
    orderId?: string;
    customerId?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) {
    const { status, orderId, customerId, page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc' } = params;
    const skip = (page - 1) * limit;

    const where = {
      ...(status && { status }),
      ...(orderId && { orderId }),
      ...(customerId && { requestedBy: customerId }),
    };

    const [items, total] = await Promise.all([
      this.prisma.refundRequestEntity.findMany({
        where,
        include: {
          order: {
            select: {
              orderNumber: true,
              customer: {
                select: {
                  user: {
                    select: { name: true, email: true }
                  }
                }
              }
            }
          }
        },
        orderBy: { [sortBy]: sortOrder },
        skip,
        take: limit,
      }),
      this.prisma.refundRequestEntity.count({ where }),
    ]);

    return {
      items: items.map(r => ({
        id: r.id,
        orderId: r.orderId,
        orderNumber: r.order.orderNumber,
        customerName: r.order.customer.user.name || 'Unknown',
        customerEmail: r.order.customer.user.email,
        amount: Number(r.amount),
        amountFormatted: Money.fromCents(r.amount).toString(),
        status: r.status as RefundRequestStatus,
        reasonCategory: r.reasonCategory as RefundReasonCategory,
        reasonDetails: r.reasonDetails,
        requestedBy: r.requestedBy,
        createdAt: r.createdAt.toISOString(),
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      }
    };
  }

  async getById(id: string): Promise<RefundRequestAdminDetailDto> {
    const r = await this.prisma.refundRequestEntity.findUnique({
      where: { id },
      include: {
        order: {
          select: {
            orderNumber: true,
            customer: {
              select: {
                id: true,
                user: {
                  select: { name: true, email: true }
                }
              }
            }
          }
        }
      }
    });

    if (!r) {
      throw new RefundRequestNotFoundException({ id });
    }

    const auditTrail = [
      {
        action: 'CREATED',
        actor: r.requestedBy,
        timestamp: r.createdAt.toISOString(),
      }
    ];

    if (r.processedAt) {
      auditTrail.push({
        action: r.status === 'REJECTED' ? 'REJECTED' : 'APPROVED',
        actor: (r.approvedBy || r.rejectedBy)!,
        timestamp: r.processedAt.toISOString(),
      });
    }

    return {
      id: r.id,
      orderId: r.orderId,
      orderNumber: r.order.orderNumber,
      paymentId: r.paymentId,
      customer: {
        id: r.order.customer.id,
        name: r.order.customer.user.name || 'Unknown',
        email: r.order.customer.user.email || '',
      },
      amount: Number(r.amount),
      amountFormatted: Money.fromCents(r.amount).toString(),
      status: r.status as RefundRequestStatus,
      reasonCategory: r.reasonCategory as RefundReasonCategory,
      reasonDetails: r.reasonDetails,
      notes: r.notes,
      restockingFee: r.restockingFee !== null ? Number(r.restockingFee) : null,
      requestedBy: r.requestedBy,
      approvedBy: r.approvedBy,
      rejectedBy: r.rejectedBy,
      rejectionReason: r.rejectionReason,
      createdAt: r.createdAt.toISOString(),
      processedAt: r.processedAt?.toISOString(),
      auditTrail,
    };
  }
}


