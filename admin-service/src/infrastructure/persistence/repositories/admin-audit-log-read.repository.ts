import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { 
  AuditLogDetails, 
  AuditLogSummary, 
  IAdminAuditLogReadRepository,
  AuditLogListResponse
} from '../../../domain/contracts/admin-audit-log-read-repository.interface';

@Injectable()
export class AdminAuditLogReadRepository implements IAdminAuditLogReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getLogs(options: {
    page: number;
    limit: number;
    adminId?: string;
    action?: string;
  }): Promise<AuditLogListResponse> {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (options.adminId) where.adminId = options.adminId;
    if (options.action) where.action = options.action;

    const [total, logs] = await Promise.all([
      this.prisma.adminAuditLog.count({ where }),
      this.prisma.adminAuditLog.findMany({
        where,
        include: {
          admin: true,
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      items: logs.map((l) => ({
        id: l.id,
        adminId: l.adminId,
        adminName: l.admin.displayName,
        action: l.action,
        targetType: l.resourceType || 'UNKNOWN',
        targetId: l.resourceId || 'UNKNOWN',
        status: l.success ? 'SUCCESS' : 'FAILURE',
        occurredAt: l.createdAt,
      })),
      total,
      page,
      limit,
    };
  }

  async getLogDetails(logId: string): Promise<AuditLogDetails | null> {
    const l = await this.prisma.adminAuditLog.findUnique({
      where: { id: logId },
      include: {
        admin: true,
      },
    });

    if (!l) return null;

    return {
      id: l.id,
      adminId: l.adminId,
      adminName: l.admin.displayName,
      action: l.action,
      targetType: l.resourceType || 'UNKNOWN',
      targetId: l.resourceId || 'UNKNOWN',
      status: l.success ? 'SUCCESS' : 'FAILURE',
      occurredAt: l.createdAt,
      metadata: {
        previousState: l.previousState,
        newState: l.newState,
        errorMessage: l.errorMessage,
      },
      requestContext: {
        ipAddress: l.ipAddress,
        userAgent: l.userAgent,
        sessionId: l.sessionId,
      },
    };
  }
}
