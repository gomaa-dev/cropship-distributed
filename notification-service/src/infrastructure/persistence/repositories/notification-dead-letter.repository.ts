import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { NotificationChannel } from '@shared/domain/enums';

/**
 * Repository interface for Notification Dead Letter records.
 * Operational infrastructure, not a domain aggregate.
 */
export interface INotificationDeadLetterRepository {
  create(data: CreateNotificationDeadLetterInput): Promise<void>;
  resolve(id: string, resolvedBy: string, resolutionNote: string): Promise<void>;
  findMany(filter: NotificationDeadLetterFilter): Promise<NotificationDeadLetterDto[]>;
}

export interface CreateNotificationDeadLetterInput {
  readonly dispatchId: string;
  readonly eventId: string;
  readonly userId: string;
  readonly channel: NotificationChannel;
  readonly correlationId: string | null;
  readonly jobData: Record<string, unknown>;
  readonly failureReason: string;
  readonly attemptsMade: number;
}

export interface NotificationDeadLetterFilter {
  readonly userId?: string;
  readonly resolved?: boolean;
  readonly exhaustedAfter?: Date;
  readonly exhaustedBefore?: Date;
  readonly channel?: NotificationChannel;
}

export interface NotificationDeadLetterDto {
  readonly id: string;
  readonly dispatchId: string;
  readonly eventId: string;
  readonly userId: string;
  readonly channel: NotificationChannel;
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
export class NotificationDeadLetterRepository implements INotificationDeadLetterRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateNotificationDeadLetterInput): Promise<void> {
    await this.prisma.notificationDeadLetterEntity.upsert({
      where: {
        dispatchId_channel: {
          dispatchId: data.dispatchId,
          channel: data.channel,
        },
      },
      update: {}, // No-op if exists (idempotency)
      create: {
        dispatchId: data.dispatchId,
        eventId: data.eventId,
        userId: data.userId,
        channel: data.channel,
        correlationId: data.correlationId,
        jobData: data.jobData as any,
        failureReason: data.failureReason,
        attemptsMade: data.attemptsMade,
      },
    });
  }

  async resolve(id: string, resolvedBy: string, resolutionNote: string): Promise<void> {
    await this.prisma.notificationDeadLetterEntity.update({
      where: { id },
      data: {
        resolvedAt: new Date(),
        resolvedBy,
        resolutionNote,
      },
    });
  }

  async findMany(filter: NotificationDeadLetterFilter): Promise<NotificationDeadLetterDto[]> {
    const where: any = {};

    if (filter.userId) {
      where.userId = filter.userId;
    }

    if (filter.channel) {
      where.channel = filter.channel;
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

    const records = await this.prisma.notificationDeadLetterEntity.findMany({
      where,
      orderBy: { exhaustedAt: 'desc' },
    });

    return records as NotificationDeadLetterDto[];
  }
}

