import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { UserListDto } from '@shared/contracts/user/api/user-api.interface';
import { PaginatedResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PaginationUtil } from '@shared/common/utils/pagination/utils/pagination.util';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';

import { CustomerType, SupplierType, UserCountry, UserRole } from '@shared/domain/enums';
import { PrismaService } from '@shared/modules/database/prisma.service';

// import removed
// import removed
import { UserDtoMapper } from '../../../application/mappers/user-dto.mapper';
import { ListUsersQuery } from '../../../application/queries/list-users.query';
import {
  IUserReadRepository,
  UserAdminListResult,
  UserAnalytics,
  UserGrowthMetrics,
  UserRawResult,
  UserRoleDistribution,
} from '../../../domain/contracts/user-read.repository.interface';

@Injectable()
export class UserReadRepository implements IUserReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ===========================================================================
  // 1. CORE LISTING
  // ===========================================================================

  async list(query: ListUsersQuery): Promise<PaginatedResult<UserListDto>> {
    const where = this.buildListWhere(query);
    const orderBy = PrismaUtil.toOrderBy(query.sortBy, query.orderBy);
    const { page = 1, limit = 10 } = query;

    const [raw, total] = await Promise.all([
      this.prisma.userEntity.findMany({
        where,
        select: this.userListSelect,
        orderBy,
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.userEntity.count({ where }),
    ]);

    const items = UserDtoMapper.toListDtoMany(raw);
    return PaginationUtil.paginate(items, total, limit, page);
  }

  async count(query?: Partial<ListUsersQuery>): Promise<number> {
    const where = query ? this.buildListWhere(query) : PrismaUtil.onlyActive();
    return this.prisma.userEntity.count({ where });
  }

  // ===========================================================================
  // 2. SINGLE-ENTITY LOOKUPS
  // ===========================================================================

  async findRawByEmail(email: string): Promise<UserRawResult | null> {
    const result = await this.prisma.userEntity.findFirst({
      where: { email },
      select: this.userMasterSelect,
    });
    return this.mapToRawResult(result);
  }

  async findRawById(id: string): Promise<UserRawResult | null> {
    const result = await this.prisma.userEntity.findUnique({
      where: { id },
      select: this.userMasterSelect,
    });
    return this.mapToRawResult(result);
  }

  async findRawByPhone(phoneNumber: string): Promise<UserRawResult | null> {
    const normalized = phoneNumber.startsWith('+') ? phoneNumber : '+' + phoneNumber;
    const withoutPlus = normalized.startsWith('+') ? normalized.slice(1) : normalized;

    const result = await this.prisma.userEntity.findFirst({
      where: {
        phoneNumber: { in: [normalized, withoutPlus] },
      },
      select: this.userMasterSelect,
    });
    return this.mapToRawResult(result);
  }

  async findRawByCustomerId(customerId: string): Promise<UserRawResult | null> {
    const result = await this.prisma.userEntity.findFirst({
      where: { customer: { id: customerId } },
      select: this.userMasterSelect,
    });
    return this.mapToRawResult(result);
  }

  async findRawBySupplierId(supplierId: string): Promise<UserRawResult | null> {
    const result = await this.prisma.userEntity.findFirst({
      where: { supplier: { id: supplierId } },
      select: this.userMasterSelect,
    });
    return this.mapToRawResult(result);
  }

  async findRawByDriverId(driverId: string): Promise<UserRawResult | null> {
    const result = await this.prisma.userEntity.findFirst({
      where: { driver: { id: driverId } },
      select: this.userMasterSelect,
    });
    return this.mapToRawResult(result);
  }

  // ===========================================================================
  // 3. METADATA QUERIES
  // ===========================================================================

  async getRole(userId: string): Promise<UserRole | null> {
    const result = await this.prisma.userEntity.findUnique({
      where: { id: userId },
      select: { role: true },
    });
    return (result?.role as UserRole) ?? null;
  }

  async getNotificationSettings(userId: string): Promise<any | null> {
    const result = await this.prisma.userEntity.findUnique({
      where: { id: userId },
      select: {
        notificationSettings: {
          include: {
            preferences: true,
          },
        },
      },
    });

    if (!result?.notificationSettings) return null;

    const ns = result.notificationSettings;
    return {
      id: ns.id,
      userId: ns.userId,
      preferences: ns.preferences.map((p) => ({
        eventCode: p.eventCode,
        channel: p.channel as any,
        enabled: p.enabled,
      })),
      quietHoursEnabled: ns.quietHoursEnabled,
      quietHoursStart: ns.quietHoursStart,
      quietHoursEnd: ns.quietHoursEnd,
      timezone: ns.timezone,
      version: ns.version,
    };
  }

  // ===========================================================================
  // 4. ANALYTICS & STATISTICS
  // ===========================================================================

  async getRoleDistribution(): Promise<UserRoleDistribution[]> {
    const result = await this.prisma.userEntity.groupBy({
      by: ['role'],
      where: PrismaUtil.onlyActive(),
      _count: { role: true },
    });

    return result.map((r) => ({
      role: r.role as UserRole,
      count: r._count.role,
    }));
  }

  async getGrowthMetrics(startDate: Date, endDate: Date): Promise<UserGrowthMetrics> {
    const [newUsers, churnedUsers] = await Promise.all([
      this.prisma.userEntity.count({
        where: {
          createdAt: { gte: startDate, lte: endDate },
        },
      }),
      this.prisma.userEntity.count({
        where: {
          deletedAt: { gte: startDate, lte: endDate },
        },
      }),
    ]);

    return {
      startDate,
      endDate,
      newUsers,
      churnedUsers,
      netGrowth: newUsers - churnedUsers,
    };
  }

  async getStatistics(): Promise<UserAnalytics> {
    const [total, active, verified, admins, newThisMonth] = await Promise.all([
      this.prisma.userEntity.count(),
      this.count(),
      this.prisma.userEntity.count({
        where: { ...PrismaUtil.onlyActive(), emailVerified: true },
      }),
      this.prisma.userEntity.count({
        where: { ...PrismaUtil.onlyActive(), role: UserRole.ADMIN },
      }),
      this.countNewUsers(30),
    ]);

    return {
      totalUsers: total,
      activeUsers: active,
      verifiedUsers: verified,
      adminCount: admins,
      newThisMonth,
    };
  }

  // ===========================================================================
  // 5. ADMIN VIEWS
  // ===========================================================================

  async getAdminList(query: ListUsersQuery): Promise<UserAdminListResult> {
    const paginated = await this.list(query);

    const where = this.buildListWhere(query);
    const [logins, verifiedUsers] = await Promise.all([
      this.prisma.userSecurityEntity.aggregate({
        where: { user: where },
        _sum: { loginCount: true },
      }),
      this.prisma.userEntity.count({
        where: { ...where, emailVerified: true },
      }),
    ]);

    return {
      users: paginated,
      statistics: {
        totalLogins: logins._sum.loginCount || 0,
        verifiedUsers,
      },
    };
  }

  // ===========================================================================
  // PRIVATE SELECT PROJECTIONS
  // ===========================================================================

  private readonly userListSelect = {
    id: true,
    email: true,
    name: true,
    role: true,
    country: true,
    isActive: true,
    emailVerified: true,
    phoneVerified: true,
    createdAt: true,
    updatedAt: true,
    security: {
      select: {
        lastLoginAt: true,
        loginCount: true,
      },
    },
  } as const;

  private readonly userMasterSelect = {
    id: true,
    email: true,
    name: true,
    phoneNumber: true,
    role: true,
    country: true,
    password: true,
    isActive: true,
    emailVerified: true,
    phoneVerified: true,
    hasCompletedOnboarding: true,
    createdAt: true,
    deletedAt: true,
    preferredLanguage: true,
    timezone: true,
    devices: {
      where: { isActive: true, deletedAt: null },
      select: { deviceToken: true },
    },
    customer: {
      select: { id: true, type: true, referralCode: true },
    },
    supplier: {
      select: { id: true, type: true },
    },
  } as const;

  // ===========================================================================
  // PRIVATE HELPERS
  // ===========================================================================

  private mapToRawResult(result: any): UserRawResult | null {
    if (!result) return null;
    return {
      ...result,
      role: result.role as UserRole,
      country: result.country as UserCountry,
      customerId: result.customer?.id,
      referralCode: result.customer?.referralCode,
      supplierId: result.supplier?.id,
      type: (result.customer?.type || result.supplier?.type) as CustomerType | SupplierType,
    };
  }

  private async countNewUsers(days: number): Promise<number> {
    const threshold = new Date();
    threshold.setDate(threshold.getDate() - days);
    return this.prisma.userEntity.count({
      where: { createdAt: { gte: threshold } },
    });
  }

  private buildListWhere(query: Partial<ListUsersQuery>): Prisma.UserEntityWhereInput {
    const where: Prisma.UserEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
    };

    // 1. Search (Query)
    if (query.search) {
      where.OR = [
        { email: { contains: query.search, mode: 'insensitive' } },
        { name: { contains: query.search, mode: 'insensitive' } },
        { phoneNumber: { contains: query.search } },
      ];
    }

    // 2. Filters
    if (query.role) where.role = query.role;
    if (query.country) where.country = query.country;
    if (query.isActive !== undefined) where.isActive = query.isActive;
    if (query.emailVerified !== undefined) where.emailVerified = query.emailVerified;
    if (query.hasCompletedOnboarding !== undefined)
      where.hasCompletedOnboarding = query.hasCompletedOnboarding;

    // 3. Notification Filters
    if (query.notificationsDisabled) {
      where.notificationSettings = {
        preferences: {
          some: {
            channel: query.notificationsDisabled.toUpperCase() as any,
            enabled: false,
          },
        },
      };
    }

    // 4. Date Range Filters
    if (query.createdAfter || query.createdBefore) {
      const createdAfter = query.createdAfter ? new Date(query.createdAfter) : undefined;
      const createdBefore = query.createdBefore ? new Date(query.createdBefore) : undefined;
      where.createdAt = PrismaUtil.toDateRange(createdAfter, createdBefore);
    }

    // 5. Activity Filters
    if (query.lastLoginBefore) {
      where.security = {
        OR: [{ lastLoginAt: { lt: query.lastLoginBefore } }, { lastLoginAt: null }],
      };
    }

    // 6. Registration Filters (Pending Verification)
    if (query.registeredBefore) {
      const currentCreatedAt = where.createdAt as Prisma.DateTimeFilter | undefined;
      where.createdAt = {
        ...(typeof currentCreatedAt === 'object' ? currentCreatedAt : {}),
        lt: new Date(query.registeredBefore),
      };
      if (query.emailVerified === undefined) {
        where.emailVerified = false;
      }
    }

    return where;
  }
}




