import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { PrismaAdminPaymentQueryService } from '../../../../infra/queries/prisma-admin-payment-query.service';
import { PaymentStatus, RefundStatus, RefundRequestStatus } from '@prisma/client';

describe('PrismaAdminPaymentQueryService', () => {
  let service: PrismaAdminPaymentQueryService;
  let prisma: PrismaService;

  const mockPrisma = {
    paymentEntity: {
      count: jest.fn(),
      findMany: jest.fn(),
      aggregate: jest.fn(),
    },
    refundTransactionEntity: {
      aggregate: jest.fn(),
    },
    refundRequestEntity: {
      count: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PrismaAdminPaymentQueryService,
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    service = module.get<PrismaAdminPaymentQueryService>(PrismaAdminPaymentQueryService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getPayments', () => {
    it('should return paginated payments', async () => {
      const mockPayments = [
        {
          id: 'pay-1',
          orderId: 'ord-1',
          order: { orderNumber: 'ORD-001' },
          capturedAmount: 1000n,
          authorizedAmount: 1000n,
          currency: 'EGP',
          status: PaymentStatus.FULL_PAYMENT_CONFIRMED,
          gatewayType: 'STRIPE',
          gatewayTransactionId: 'txn-1',
          createdAt: new Date(),
        },
      ];

      mockPrisma.paymentEntity.count.mockResolvedValue(1);
      mockPrisma.paymentEntity.findMany.mockResolvedValue(mockPayments);

      const result = await service.getPayments({ page: 1, limit: 10 });

      expect(result.data).toHaveLength(1);
      expect(result.data[0].amount).toBe('1000');
      expect(result.total).toBe(1);
    });
  });

  describe('getFinancialStats', () => {
    it('should calculate financial statistics', async () => {
      mockPrisma.paymentEntity.aggregate.mockResolvedValue({ _sum: { capturedAmount: 50000n } });
      mockPrisma.refundTransactionEntity.aggregate.mockResolvedValue({ _sum: { amount: 5000n } });
      mockPrisma.refundRequestEntity.count.mockResolvedValue(3);

      const result = await service.getFinancialStats();

      expect(result.totalRevenue).toBe('50000');
      expect(result.totalRefunds).toBe('5000');
      expect(result.pendingRefundsCount).toBe(3);
    });
  });
});
