import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import {
  CampaignTargetCriteria,
  ChurnAnalysis,
  CustomerAdminListResult,
  CustomerCampaignDto,
  CustomerFilterCriteria,
  CustomerGrowthMetrics,
  CustomerListDto,
  CustomerLoyaltyDto,
  CustomerSearchCriteria,
  CustomerStatistics,
  CustomerWithAddressDto,
  CustomerWithTrialDto,
  ICustomerReadRepository,
  LoyaltyPointsDistribution,
  LTVDistribution,
  SubscriptionDistribution,
} from '../../../domain/contracts/customer-read-repository.interface';
import { CustomerReadMapper } from '../mappers/customer/customer-read.mapper';

@Injectable()
export class CustomerReadRepository implements ICustomerReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ==================== SEARCH & FILTERING ====================

  async search(
    criteria: CustomerSearchCriteria,
  ): Promise<ListResult<CustomerListDto>> {
    const where = this.buildSearchWhere(criteria);
    const orderBy = PrismaUtil.toOrderBy(criteria.sortBy, criteria.sortOrder);

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy,
        ...PrismaUtil.paginate(criteria.page, criteria.limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  async findByCriteria(
    criteria: CustomerFilterCriteria,
  ): Promise<ListResult<CustomerListDto>> {
    const where = this.buildFilterWhere(criteria);

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(criteria.page, criteria.limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  // ==================== SUBSCRIPTION ANALYTICS ====================

  async findAllWithActiveSubscription(
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      ActiveSubscriptionEntity: {
        status: { in: ['active', 'trialing'] },
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  async findInTrialPeriod(
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerWithTrialDto>> {
    const now = new Date();
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      ActiveSubscriptionEntity: {
        status: 'trialing',
        trialEnd: { gte: now },
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerTrialSelect,
        orderBy: { ActiveSubscriptionEntity: { trialEnd: 'asc' } },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toWithTrialDtoMany(raw), total };
  }

  async getSubscriptionDistribution(): Promise<
    ListResult<SubscriptionDistribution>
  > {
    const result = await this.prisma.activeSubscriptionEntity.groupBy({
      by: ['planId', 'planName'],
      where: {
        status: { in: ['active', 'trialing'] },
        customer: PrismaUtil.onlyActive(),
      },
      _count: { planId: true },
    });

    const items = result.map((r) => ({
      planId: r.planId.toString(),
      planName: r.planName,
      count: r._count.planId,
    }));

    return { items, total: items.length };
  }

  async countWithActiveSubscription(): Promise<number> {
    return this.prisma.customerEntity.count({
      where: {
        ...PrismaUtil.onlyActive(),
        ActiveSubscriptionEntity: { status: { in: ['active', 'trialing'] } },
      },
    });
  }

  // ==================== LOYALTY ANALYTICS ====================

  async findByLoyaltyPointsRange(
    min: number,
    max: number,
  ): Promise<ListResult<CustomerLoyaltyDto>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      loyaltyPoints: { gte: min, lte: max },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerLoyaltySelect,
        orderBy: { loyaltyPoints: 'desc' },
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toLoyaltyDtoMany(raw), total };
  }

  async findTopByLoyaltyPoints(
    limit: number,
  ): Promise<ListResult<CustomerLoyaltyDto>> {
    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where: PrismaUtil.onlyActive(),
        select: this.customerLoyaltySelect,
        orderBy: { loyaltyPoints: 'desc' },
        take: limit,
      }),
      this.prisma.customerEntity.count({ where: PrismaUtil.onlyActive() }),
    ]);

    return { items: CustomerReadMapper.toLoyaltyDtoMany(raw), total };
  }

  async getLoyaltyPointsDistribution(): Promise<
    ListResult<LoyaltyPointsDistribution>
  > {
    const ranges = [
      { min: 0, max: 500, label: 'bronze' },
      { min: 501, max: 1000, label: 'silver' },
      { min: 1001, max: 5000, label: 'gold' },
      { min: 5001, max: 2147483647, label: 'platinum' },
    ];

    const items = await Promise.all(
      ranges.map(async (range) => ({
        range: range.label,
        count: await this.prisma.customerEntity.count({
          where: {
            ...PrismaUtil.onlyActive(),
            loyaltyPoints: { gte: range.min, lte: range.max },
          },
        }),
      })),
    );

    return { items, total: items.length };
  }

  // ==================== GEOGRAPHIC QUERIES ====================

  async findByGeographicArea(
    centerLat: number,
    centerLng: number,
    radiusKm: number,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerWithAddressDto>> {
    const latDelta = radiusKm / 111;
    const lngDelta = radiusKm / (111 * Math.cos((centerLat * Math.PI) / 180));

    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      addresses: {
        some: {
          isDefault: true,
          latitude: { gte: centerLat - latDelta, lte: centerLat + latDelta },
          longitude: { gte: centerLng - lngDelta, lte: centerLng + lngDelta },
        },
      },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerWithAddressSelect,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toWithAddressDtoMany(raw), total };
  }

  async findByCountry(
    country: string,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      addresses: { some: { country: country as any, isDefault: true } },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  async findByCity(
    city: string,
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      addresses: { some: { city, isDefault: true } },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  async findWithoutDefaultAddress(
    page: number,
    limit: number,
  ): Promise<ListResult<CustomerListDto>> {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      addresses: { none: { isDefault: true } },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  // ==================== CAMPAIGN TARGETING ====================

  async getCampaignTargetList(
    criteria: CampaignTargetCriteria,
  ): Promise<ListResult<CustomerCampaignDto>> {
    const where = this.buildCampaignWhere(criteria);

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerCampaignSelect,
        orderBy: { loyaltyPoints: 'desc' },
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toCampaignDtoMany(raw), total };
  }

  // ==================== ANALYTICS & STATISTICS ====================

  async getStatistics(): Promise<CustomerStatistics> {
    const [total, activeSub, points, inTrial] = await Promise.all([
      this.count(),
      this.countWithActiveSubscription(),
      this.getTotalLoyaltyPointsDistributed(),
      this.prisma.customerEntity.count({
        where: {
          ...PrismaUtil.onlyActive(),
          ActiveSubscriptionEntity: { status: 'trialing' },
        },
      }),
    ]);

    return {
      totalCustomers: total,
      activeSubscriptions: activeSub,
      totalLoyaltyPoints: points,
      averageLoyaltyPoints: total > 0 ? points / total : 0,
      customersWithAddresses: 0, // Implement based on address count
      customersInTrial: inTrial,
      customersWithPastDue: 0,
      newCustomersThisMonth: 0,
      churnedCustomersThisMonth: 0,
      subscriptionDistribution: {},
    };
  }

  async getGrowthMetrics(
    startDate: Date,
    endDate: Date,
  ): Promise<CustomerGrowthMetrics> {
    const count = await this.prisma.customerEntity.count({
      where: {
        ...PrismaUtil.onlyActive(),
        createdAt: { gte: startDate, lte: endDate },
      },
    });

    return {
      startDate,
      endDate,
      newCustomers: count,
      churnedCustomers: 0,
      netGrowth: count,
      growthRate: 0,
      retentionRate: 100,
    };
  }

  // You cannot calculate Churn or LTV accurately until your
  // OrderEntity and PaymentTransactionEntity are fully populated with real data.
  async getChurnAnalysis(daysThreshold: number): Promise<ChurnAnalysis> {
    return {
      totalCustomers: await this.count(),
      inactiveCustomers: 0,
      churnRate: 0,
      averageDaysSinceLastOrder: 0,
      churnReasons: [],
    };
  }
  async getLTVDistribution(): Promise<ListResult<LTVDistribution>> {
    return { items: [], total: 0 };
  }

  // ==================== ADMIN LIST VIEW ====================

  async getAdminList(
    page: number,
    limit: number,
    filters?: CustomerFilterCriteria,
  ): Promise<CustomerAdminListResult> {
    const where = filters
      ? this.buildFilterWhere(filters)
      : PrismaUtil.onlyActive();

    const [raw, total, stats] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy: { createdAt: 'desc' },
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.customerEntity.count({ where }),
      this.prisma.customerEntity.aggregate({
        where,
        _sum: { loyaltyPoints: true },
      }),
    ]);

    const activeSubscriptions = await this.prisma.customerEntity.count({
      where: { ...where, ActiveSubscriptionEntity: { status: 'active' } },
    });

    return {
      customers: {
        items: CustomerReadMapper.toListDtoMany(raw),
        total,
      },
      page,
      limit,
      hasMore: page * limit < total,
      statistics: {
        totalLoyaltyPoints: stats._sum.loyaltyPoints || 0,
        activeSubscriptions,
      },
    };
  }

  // ==================== COUNTS & LISTS ====================

  async countByCriteria(criteria: CustomerFilterCriteria): Promise<number> {
    return this.prisma.customerEntity.count({
      where: this.buildFilterWhere(criteria),
    });
  }

  async findInactive(days: number): Promise<ListResult<CustomerListDto>> {
    const threshold = new Date();
    threshold.setDate(threshold.getDate() - days);

    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      updatedAt: { lt: threshold },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  async findNewCustomers(days: number): Promise<ListResult<CustomerListDto>> {
    const threshold = new Date();
    threshold.setDate(threshold.getDate() - days);

    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      createdAt: { gte: threshold },
    };

    const [raw, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        select: this.customerListSelect,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.customerEntity.count({ where }),
    ]);

    return { items: CustomerReadMapper.toListDtoMany(raw), total };
  }

  // ============================================================================
  // PRIVATE SELECT PROJECTIONS (Mirrors Zod Schemas exactly)
  // ============================================================================

  private readonly customerListSelect = {
    id: true,
    userId: true,
    type: true,
    loyaltyPoints: true,
    createdAt: true,
    ActiveSubscriptionEntity: {
      select: {
        status: true,
        SubscriptionPlanEntity: { select: { name: true } },
      },
    },
  } as const;

  private readonly customerLoyaltySelect = {
    id: true,
    userId: true,
    loyaltyPoints: true,
    createdAt: true,
  } as const;

  private readonly customerTrialSelect = {
    id: true,
    userId: true,
    ActiveSubscriptionEntity: {
      select: {
        status: true,
        trialStart: true,
        trialEnd: true,
        SubscriptionPlanEntity: { select: { name: true } },
      },
    },
  } as const;

  private readonly customerWithAddressSelect = {
    id: true,
    userId: true,
    addresses: {
      where: { isDefault: true },
      select: {
        street: true,
        buildingNo: true,
        floor: true,
        landmark: true,
        notes: true,
        city: true,
        country: true,
        postalCode: true,
        latitude: true,
        longitude: true,
      },
    },
  } as const;

  private readonly customerCampaignSelect = {
    id: true,
    userId: true,
    type: true,
    loyaltyPoints: true,
    ActiveSubscriptionEntity: { select: { status: true } },
    addresses: {
      where: { isDefault: true },
      select: { country: true },
    },
  } as const;

  // ============================================================================
  // SHARED STATS HELPERS
  // ============================================================================

  async count(): Promise<number> {
    return this.prisma.customerEntity.count({ where: PrismaUtil.onlyActive() });
  }

  async getTotalLoyaltyPointsDistributed(): Promise<number> {
    const result = await this.prisma.customerEntity.aggregate({
      where: PrismaUtil.onlyActive(),
      _sum: { loyaltyPoints: true },
    });
    return result._sum.loyaltyPoints || 0;
  }

  // ============================================================================
  // PRIVATE WHERE BUILDERS (Kept for Business Logic)
  // ============================================================================

  private buildSearchWhere(
    criteria: CustomerSearchCriteria,
  ): Prisma.CustomerEntityWhereInput {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
    };
    if (criteria.query)
      where.OR = [{ userId: PrismaUtil.toSearch(criteria.query) }];
    if (criteria.type) where.type = criteria.type as any;
    if (criteria.hasActiveSubscription !== undefined) {
      where.ActiveSubscriptionEntity = criteria.hasActiveSubscription
        ? { status: { in: ['active', 'trialing'] } }
        : null;
    }
    return where;
  }

  private buildFilterWhere(
    criteria: CustomerFilterCriteria,
  ): Prisma.CustomerEntityWhereInput {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
    };
    if (criteria.type) where.type = criteria.type as any;
    if (criteria.subscriptionPlanId) {
      where.ActiveSubscriptionEntity = {
        planId: Number(criteria.subscriptionPlanId),
      };
    }
    return where;
  }

  private buildCampaignWhere(
    criteria: CampaignTargetCriteria,
  ): Prisma.CustomerEntityWhereInput {
    const where: Prisma.CustomerEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
    };
    if (criteria.minLoyaltyPoints !== undefined)
      where.loyaltyPoints = { gte: criteria.minLoyaltyPoints };
    return where;
  }
}


