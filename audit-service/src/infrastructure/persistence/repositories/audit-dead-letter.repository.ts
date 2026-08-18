import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

/**
 * Repository interface for Audit Dead Letter records.
 */
export interface IAuditDeadLetterRepository {
  create(data: CreateAuditDeadLetterInput): Promise<void>;
  resolve(id: string, resolvedBy: string, resolutionNote: string): Promise<void>;
  findMany(filter: AuditDeadLetterFilter): Promise<AuditDeadLetterDto[]>;
}

export interface CreateAuditDeadLetterInput {
  readonly eventId: string;
  readonly eventType: string;
  readonly auditDimension: 'critical' | 'security' | 'activity';
  readonly correlationId: string | null;
  readonly jobData: Record<string, unknown>;
  readonly failureReason: string;
  readonly attemptsMade: number;
}

export interface AuditDeadLetterFilter {
  readonly auditDimension?: 'critical' | 'security' | 'activity';
  readonly resolved?: boolean;
  readonly exhaustedAfter?: Date;
  readonly exhaustedBefore?: Date;
}

export interface AuditDeadLetterDto {
  readonly id: string;
  readonly eventId: string;
  readonly eventType: string;
  readonly auditDimension: string;
  readonly correlationId: string | null;
  readonly jobData: unknown;
  readonly failureReason: string;
  readonly attemptsMade: number;
  readonly exhaustedAt: Date;
  readonly resolvedAt: Date | null;
  readonly resolvedBy: string | null;
  readonly resolutionNote: string | null;
}

@Injectable()
export class AuditDeadLetterRepository implements IAuditDeadLetterRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateAuditDeadLetterInput): Promise<void> {
    await this.prisma.auditDeadLetterEntity.upsert({
      where: {
        eventId_auditDimension: {
          eventId: data.eventId,
          auditDimension: data.auditDimension,
        },
      },
      update: {}, // Idempotent
      create: {
        eventId: data.eventId,
        eventType: data.eventType,
        auditDimension: data.auditDimension,
        correlationId: data.correlationId,
        jobData: data.jobData as any,
        failureReason: data.failureReason,
        attemptsMade: data.attemptsMade,
      },
    });
  }

  async resolve(id: string, resolvedBy: string, resolutionNote: string): Promise<void> {
    await this.prisma.auditDeadLetterEntity.update({
      where: { id },
      data: {
        resolvedAt: new Date(),
        resolvedBy,
        resolutionNote,
      },
    });
  }

  async findMany(filter: AuditDeadLetterFilter): Promise<AuditDeadLetterDto[]> {
    const where: any = {};

    if (filter.auditDimension) {
      where.auditDimension = filter.auditDimension;
    }

    if (filter.resolved === true) {
      where.resolvedAt = { not: null };
    } else if (filter.resolved === false) {
      where.resolvedAt = null;
    }

    if (filter.exhaustedAfter || filter.exhaustedBefore) {
      where.exhaustedAt = {};
      if (filter.exhaustedAfter) {
        where.exhaustedAt.gte = filter.exhaustedAfter;
      }
      if (filter.exhaustedBefore) {
        where.exhaustedAt.lte = filter.exhaustedBefore;
      }
    }

    const records = await this.prisma.auditDeadLetterEntity.findMany({
      where,
      orderBy: { exhaustedAt: 'desc' },
    });

    return records as AuditDeadLetterDto[];
  }
}

