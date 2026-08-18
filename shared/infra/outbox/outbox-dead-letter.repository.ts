import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

/**
 * Repository interface for Outbox Dead Letter records.
 */
export interface IOutboxDeadLetterRepository {
  create(data: CreateOutboxDeadLetterInput): Promise<void>;
  resolve(id: string, resolvedBy: string, resolutionNote: string): Promise<void>;
  findMany(filter: OutboxDeadLetterFilter): Promise<OutboxDeadLetterDto[]>;
}

export interface CreateOutboxDeadLetterInput {
  readonly outboxId: string;
  readonly aggregateId: string;
  readonly aggregateType: string;
  readonly eventType: string;
  readonly correlationId: string | null;
  readonly payload: Record<string, unknown>;
  readonly failureReason: string;
  readonly attemptsMade: number;
}

export interface OutboxDeadLetterFilter {
  readonly aggregateType?: string;
  readonly resolved?: boolean;
  readonly exhaustedAfter?: Date;
  readonly exhaustedBefore?: Date;
}

export interface OutboxDeadLetterDto {
  readonly id: string;
  readonly outboxId: string;
  readonly aggregateId: string;
  readonly aggregateType: string;
  readonly eventType: string;
  readonly correlationId: string | null;
  readonly payload: unknown;
  readonly failureReason: string;
  readonly attemptsMade: number;
  readonly exhaustedAt: Date;
  readonly resolvedAt: Date | null;
  readonly resolvedBy: string | null;
  readonly resolutionNote: string | null;
}

@Injectable()
export class OutboxDeadLetterRepository implements IOutboxDeadLetterRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateOutboxDeadLetterInput): Promise<void> {
    await this.prisma.outboxDeadLetterEntity.upsert({
      where: {
        outboxId: data.outboxId,
      },
      update: {}, // Idempotent
      create: {
        outboxId: data.outboxId,
        aggregateId: data.aggregateId,
        aggregateType: data.aggregateType,
        eventType: data.eventType,
        correlationId: data.correlationId,
        payload: data.payload as any,
        failureReason: data.failureReason,
        attemptsMade: data.attemptsMade,
      },
    });
  }

  async resolve(id: string, resolvedBy: string, resolutionNote: string): Promise<void> {
    await this.prisma.outboxDeadLetterEntity.update({
      where: { id },
      data: {
        resolvedAt: new Date(),
        resolvedBy,
        resolutionNote,
      },
    });
  }

  async findMany(filter: OutboxDeadLetterFilter): Promise<OutboxDeadLetterDto[]> {
    const where: any = {};

    if (filter.aggregateType) {
      where.aggregateType = filter.aggregateType;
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

    const records = await this.prisma.outboxDeadLetterEntity.findMany({
      where,
      orderBy: { exhaustedAt: 'desc' },
    });

    return records as OutboxDeadLetterDto[];
  }
}
