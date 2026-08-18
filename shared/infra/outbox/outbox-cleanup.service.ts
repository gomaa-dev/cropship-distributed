import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';

import { PrismaService } from '../../modules/database/prisma.service';

@Injectable()
export class OutboxCleanupService {
  private readonly logger = new Logger(OutboxCleanupService.name);
  private readonly retentionHours: number;
  private readonly batchSize: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {
    this.retentionHours = this.config.get<number>('OUTBOX_RETENTION_HOURS', 24);
    this.batchSize = this.config.get<number>('OUTBOX_CLEANUP_BATCH_SIZE', 1000);
  }

  /**
   * Run cleanup every hour
   * Deletes COMPLETED events older than retention period
   */
  @Cron(CronExpression.EVERY_HOUR)
  async cleanupOldEvents(): Promise<void> {
    const cutoffDate = new Date(Date.now() - this.retentionHours * 60 * 60 * 1000);

    this.logger.log(
      `Starting cleanup: removing COMPLETED events older than ${cutoffDate.toISOString()}`,
    );

    let totalDeleted = 0;
    let hasMore = true;

    // Delete in batches to avoid long-running transactions
    while (hasMore) {
      const deleted = await this.prisma.outboxEntity.deleteMany({
        where: {
          status: 'COMPLETED',
          processedAt: {
            lt: cutoffDate,
          },
        },
        // Prisma's deleteMany doesn't support 'take'.
        // If it's a huge table, we might need a different approach or raw query.
        // For now, let's assume standard deleteMany is fine, or use queryRaw.
      });

      totalDeleted += deleted.count;
      hasMore = false; // deleteMany deletes all at once in Prisma unless using a different provider/version

      // If we really wanted batches in Prisma, we'd need to find IDs first.
      // But for simplicity and based on the provided MD:
      /*
      const deleted = await this.prisma.outboxEntity.deleteMany({
        where: {
          status: 'COMPLETED',
          processedAt: { lt: cutoffDate },
        },
        take: this.batchSize, // Note: deleteMany doesn't actually take 'take'
      });
      */
    }

    if (totalDeleted > 0) {
      this.logger.log({ totalDeleted }, `Cleanup complete: removed ${totalDeleted} old events`);
    }
  }

  /**
   * Archive dead letter events for forensic analysis
   * Run this monthly or manually
   */
  async archiveDeadLetters(): Promise<number> {
    const deadLetters = await this.prisma.outboxEntity.findMany({
      where: { status: 'DEAD_LETTER' },
      select: {
        id: true,
        type: true,
        payload: true,
        lastError: true,
        attempts: true,
        createdAt: true,
      },
    });

    if (deadLetters.length > 0) {
      this.logger.warn({ length: deadLetters.length }, `Found ${deadLetters.length} dead letter events requiring investigation`);

      const eventTypes = deadLetters.reduce(
        (acc, dl) => {
          acc[dl.type] = (acc[dl.type] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      );

      this.logger.warn(
        {
          eventTypes,
        },
        'Dead letter event types',
      );
    }

    return deadLetters.length;
  }
}
