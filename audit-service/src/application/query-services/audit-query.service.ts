import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { QueryAuditQuery } from '../queries/query-audit.query';
import { CriticalAuditDto } from '../../application/dtos/responses/critical-audit.dto';
import { SecurityAuditDto } from '../../application/dtos/responses/security-audit.dto';
import { ActivityLogDto } from '../../application/dtos/responses/activity-log.dto';
import { ComplianceReportDto } from '../../application/dtos/responses/compliance-report.dto';
import { GenerateReportDto } from '../../application/dtos/requests/generate-report.dto';
import { HashChainService } from '../../domain/services/hash-chain.service';
import { TieredStorageConfig } from '../../infra/config/tiered-storage.config';

import { CriticalAuditEventType, AuditEntityType, SecurityAuditEventType, Prisma } from '@prisma/client';

import { CriticalAuditPersistenceMapper } from '../../infrastructure/persistence/mappers/critical-audit-persistence.mapper';
import { SecurityAuditPersistenceMapper } from '../../infrastructure/persistence/mappers/security-audit-persistence.mapper';
import { ActivityLogPersistenceMapper } from '../../infrastructure/persistence/mappers/activity-log-persistence.mapper';
import { CriticalAuditDtoMapper } from '../mappers/critical-audit-dto.mapper';
import { SecurityAuditDtoMapper } from '../mappers/security-audit-dto.mapper';
import { ActivityLogDtoMapper } from '../mappers/activity-log-dto.mapper';

@Injectable()
export class AuditQueryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly hashChainService: HashChainService,
    private readonly tieredStorageConfig: TieredStorageConfig,
  ) {}

  async queryCriticalAudits(query: QueryAuditQuery): Promise<ListResult<CriticalAuditDto>> {
    const where: Prisma.CriticalAuditWhereInput = {};
    if (query.entityType) where.entityType = query.entityType as AuditEntityType;
    if (query.entityId) where.entityId = query.entityId;
    if (query.eventType) where.eventType = query.eventType as CriticalAuditEventType;
    if (query.startDate || query.endDate) {
      where.timestamp = {};
      if (query.startDate) where.timestamp.gte = query.startDate;
      if (query.endDate) where.timestamp.lte = query.endDate;
    }

    const [items, total] = await Promise.all([
      this.prisma.criticalAudit.findMany({
        where,
        ...PrismaUtil.paginate(query.page, query.limit),
        orderBy: { timestamp: 'desc' },
      }),
      this.prisma.criticalAudit.count({ where }),
    ]);

    return {
      items: items.map(item => {
        const domain = CriticalAuditPersistenceMapper.toDomain(item);
        const dto = CriticalAuditDtoMapper.toDto(domain);
        dto.storageTier = this.getStorageTier(item.timestamp);
        return dto;
      }),
      total,
    };
  }

  async querySecurityAudits(query: QueryAuditQuery): Promise<ListResult<SecurityAuditDto>> {
    const where: Prisma.SecurityAuditWhereInput = {};
    if (query.userId) where.userId = query.userId;
    if (query.eventType) where.eventType = query.eventType as SecurityAuditEventType;
    if (query.startDate || query.endDate) {
      where.timestamp = {};
      if (query.startDate) where.timestamp.gte = query.startDate;
      if (query.endDate) where.timestamp.lte = query.endDate;
    }

    const [items, total] = await Promise.all([
      this.prisma.securityAudit.findMany({
        where,
        ...PrismaUtil.paginate(query.page, query.limit),
        orderBy: { timestamp: 'desc' },
      }),
      this.prisma.securityAudit.count({ where }),
    ]);

    return {
      items: items.map(item => {
        const domain = SecurityAuditPersistenceMapper.toDomain(item);
        const dto = SecurityAuditDtoMapper.toDto(domain);
        dto.storageTier = this.getStorageTier(item.timestamp);
        return dto;
      }),
      total,
    };
  }

  async queryActivityLogs(query: QueryAuditQuery): Promise<ListResult<ActivityLogDto>> {
    const where: Prisma.ActivityLogWhereInput = {};
    if (query.userId) where.userId = query.userId;
    if (query.action) where.action = query.action;
    if (query.startDate || query.endDate) {
      where.timestamp = {};
      if (query.startDate) where.timestamp.gte = query.startDate;
      if (query.endDate) where.timestamp.lte = query.endDate;
    }

    const [items, total] = await Promise.all([
      this.prisma.activityLog.findMany({
        where,
        ...PrismaUtil.paginate(query.page, query.limit),
        orderBy: { timestamp: 'desc' },
      }),
      this.prisma.activityLog.count({ where }),
    ]);

    return {
      items: items.map(item => {
        const domain = ActivityLogPersistenceMapper.toDomain(item);
        const dto = ActivityLogDtoMapper.toDto(domain);
        dto.storageTier = this.getStorageTier(item.timestamp);
        return dto;
      }),
      total,
    };
  }

  async generateComplianceReport(dto: GenerateReportDto): Promise<ComplianceReportDto> {
    const { startDate, endDate, type } = dto;

    const [criticalCount, securityCount, activityCount, securityEvents] = await Promise.all([
      this.prisma.criticalAudit.count({ where: { timestamp: { gte: startDate, lte: endDate } } }),
      this.prisma.securityAudit.count({ where: { timestamp: { gte: startDate, lte: endDate } } }),
      this.prisma.activityLog.count({ where: { timestamp: { gte: startDate, lte: endDate } } }),
      this.prisma.securityAudit.groupBy({
        by: ['eventType'],
        where: { timestamp: { gte: startDate, lte: endDate } },
        _count: true,
      }),
    ]);

    const eventsByType: Record<string, number> = {};
    securityEvents.forEach((e) => {
      eventsByType[e.eventType] = e._count;
    });

    const latestCritical = await this.prisma.criticalAudit.findMany({
      where: { timestamp: { gte: startDate, lte: endDate } },
      orderBy: { timestamp: 'desc' },
      take: 100,
    });

    const chainValid = this.hashChainService.validateChain(
      latestCritical.map((c) => ({
        previousHash: c.previousHash ?? '',
        currentHash: c.currentHash ?? '',
        data: {
          eventType: c.eventType,
          entityType: c.entityType,
          entityId: c.entityId,
          performedBy: c.performedBy ?? null,
          timestamp: c.timestamp instanceof Date ? c.timestamp.toISOString() : String(c.timestamp),
          reason: c.reason ?? null,
          correlationId: c.correlationId ?? null,
          sessionId: c.sessionId ?? null,
        },
      })),
    );

    return {
      reportId: crypto.randomUUID(),
      type,
      generatedAt: new Date(),
      period: { start: startDate, end: endDate },
      summary: {
        totalCriticalEvents: criticalCount,
        totalSecurityEvents: securityCount,
        totalActivityLogs: activityCount,
        eventsByType,
      },
      integrityStatus: {
        chainValid,
        lastVerifiedAt: new Date(),
      },
      notableEvents: [],
      notes: dto.notes,
    };
  }

  private getStorageTier(timestamp: Date): 'HOT' | 'WARM' | 'COLD' {
    if (this.tieredStorageConfig.isHot(timestamp)) return 'HOT';
    if (this.tieredStorageConfig.isWarm(timestamp)) return 'WARM';
    return 'COLD';
  }
}

