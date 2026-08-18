import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron } from '@nestjs/schedule';
import { OutboxStatus } from '@prisma/client';

import { ExceptionParser } from '@shared/common/utils/pagination/utils/exception-parser.util';

import { PrismaService } from '../../modules/database/prisma.service';
import { DomainJobData } from '../events/domain-job-data.interface';
import { EventPublisher } from '../events/event-publisher.interface';
import { OutboxDeadLetterRepository } from './outbox-dead-letter.repository';
import { OutboxMetricsService } from './outbox-metrics.service';

@Injectable()
export class OutboxRelayService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OutboxRelayService.name);
  private readonly instanceId: string;
  private readonly batchSize: number;
  private readonly maxRetries: number;
  private isProcessing = false;
  private shutdownRequested = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly publisher: EventPublisher,
    private readonly metrics: OutboxMetricsService,
    private readonly config: ConfigService,
    private readonly deadLetterRepo: OutboxDeadLetterRepository,
  ) {
    this.instanceId = `relay-${process.pid}-${Date.now()}`;
    this.batchSize = this.config.get<number>('OUTBOX_BATCH_SIZE', 20);
    this.maxRetries = this.config.get<number>('OUTBOX_MAX_RETRIES', 3);
  }

  onModuleInit() {
    this.logger.log({ instanceId: this.instanceId }, `Outbox relay initialized: ${this.instanceId}`);
  }

  async onModuleDestroy() {
    this.shutdownRequested = true;
    this.logger.log('Graceful shutdown initiated, waiting for current batch...');

    // Wait for current processing to complete (max 30 seconds)
    const maxWait = 30000;
    const startTime = Date.now();

    while (this.isProcessing && Date.now() - startTime < maxWait) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    if (this.isProcessing) {
      this.logger.warn('Shutdown timeout reached, some events may be reprocessed');
    }
  }

  /**
   * Main relay heartbeat - runs every 5 seconds
   * Uses distributed locking via SELECT FOR UPDATE SKIP LOCKED
   */
  @Cron('*/5 * * * * *') // Every 5 seconds
  async processOutbox(): Promise<void> {
    // Prevent concurrent executions
    if (this.isProcessing) {
      this.logger.debug('Previous batch still processing, skipping this cycle');
      this.metrics.recordSkippedCycle();
      return;
    }

    // Respect graceful shutdown
    if (this.shutdownRequested) {
      this.logger.debug('Shutdown requested, skipping new batch');
      return;
    }

    this.isProcessing = true;
    const startTime = Date.now();

    try {
      const processedCount = await this.processBatch();
      const duration = Date.now() - startTime;

      if (processedCount > 0) {
        this.logger.log({ processedCount, duration, instanceId: this.instanceId }, `Processed ${processedCount} events in ${duration}ms (${this.instanceId})`);
      }

      this.metrics.recordBatch(processedCount, duration);
    } catch (error) {
      this.logger.error(
        {
          instanceId: this.instanceId,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Fatal error in relay cycle',
      );
      this.metrics.recordFatalError();
    } finally {
      this.isProcessing = false;
    }
  }

  /**
   * Process a single batch with distributed locking
   * Uses SELECT FOR UPDATE SKIP LOCKED for race-free locking
   */
  private async processBatch(): Promise<number> {
    const now = new Date();

    // Atomic claim: lock pending events that are ready to process
    // This prevents race conditions between multiple relay instances
    // We use queryRaw because Prisma doesn't support SKIP LOCKED natively in its standard API
    const tasks = await this.prisma.$queryRawUnsafe<any[]>(
      `
      UPDATE outbox
      SET 
        status = 'PROCESSING'::"OutboxStatus",
        "processingStartedAt" = $1,
        "relayInstance" = $2,
        attempts = attempts + 1
      WHERE id IN (
        SELECT id 
        FROM outbox
        WHERE 
          status = 'PENDING'::"OutboxStatus"
          AND ("nextRetryAt" IS NULL OR "nextRetryAt" <= $1)
        ORDER BY "createdAt" ASC
        LIMIT $3
        FOR UPDATE SKIP LOCKED
      )
      RETURNING *
    `,
      now,
      this.instanceId,
      this.batchSize,
    );

    if (tasks.length === 0) {
      return 0;
    }

    this.logger.debug({ length: tasks.length }, `Claimed ${tasks.length} events for processing`);

    // Process each task
    let successCount = 0;
    let failureCount = 0;

    for (const task of tasks) {
      try {
        await this.processTask(task);
        successCount++;
      } catch (error) {
        failureCount++;
        await this.handleTaskFailure(task, ExceptionParser.parseToError(error));
      }
    }

    this.logger.debug({ successCount, failureCount }, `Batch complete: ${successCount} succeeded, ${failureCount} failed`);

    return successCount;
  }

  /**
   * Process a single task - publish to message broker
   */
  private async processTask(task: any): Promise<void> {
    const startTime = Date.now();

    // Parse the JSON payload - it's already a complete DomainJobData structure
    const jobData = JSON.parse(task.payload) as DomainJobData;

    // Publish directly with the flat structure (bypasses publishLegacy wrapping)
    await this.publisher.publishFromOutbox(jobData, {
      idempotencyKey: task.idempotencyKey,
    });

    // Mark as completed
    await this.prisma.outboxEntity.update({
      where: { id: task.id },
      data: {
        status: 'COMPLETED' as OutboxStatus,
        processedAt: new Date(),
        lastError: null, // Clear any previous errors
      },
    });

    const duration = Date.now() - startTime;
    this.metrics.recordSuccess(task.type, duration);

    this.logger.debug({ type: task.type, id: task.id, duration }, `Event published: ${task.type} (${task.id}) in ${duration}ms`);
  }

  /**
   * Handle task failure with exponential backoff
   */
  private async handleTaskFailure(task: any, error: Error): Promise<void> {
    const errorMessage = error.message.substring(0, 500); // Limit error length
    const newErrorCount = (task.errorCount || 0) + 1;

    // Calculate exponential backoff: 2^attempts * 60 seconds
    const backoffSeconds = Math.min(
      Math.pow(2, task.attempts) * 60,
      3600, // Max 1 hour
    );
    const nextRetryAt = new Date(Date.now() + backoffSeconds * 1000);

    // Determine final status
    let newStatus: OutboxStatus;
    if (task.attempts >= this.maxRetries) {
      newStatus = 'DEAD_LETTER' as OutboxStatus;
      this.logger.error(
        {
          outboxId: task.id,
          eventType: task.type,
          attempts: task.attempts,
          err: error,
        },
        `Event moved to dead letter queue: ${task.type} after ${task.attempts} attempts`,
      );
      this.metrics.recordDeadLetter(task.type);

      // FR-013: Write to dedicated DLQ table
      void this.deadLetterRepo
        .create({
          outboxId: task.id,
          aggregateId: task.aggregateId,
          aggregateType: task.aggregateType,
          eventType: task.type,
          correlationId: task.correlationId ?? null,
          payload: (typeof task.payload === 'string'
            ? JSON.parse(task.payload)
            : task.payload) as Record<string, unknown>,
          failureReason: errorMessage,
          attemptsMade: task.attempts,
        })
        .catch((dlqError) => {
          this.logger.error(
            {
              outboxId: task.id,
              err: dlqError instanceof Error ? dlqError : new Error(String(dlqError)),
            },
            `DLQ write failed for outbox ${task.id}`,
          );
        });
    } else {
      newStatus = 'PENDING' as OutboxStatus;
      this.logger.warn({ type: task.type, id: task.id, attempts: task.attempts, maxRetries: this.maxRetries }, `Event retry scheduled: ${task.type} (${task.id}) - attempt ${task.attempts}/${this.maxRetries}, next retry at ${nextRetryAt.toISOString()}`);
    }

    await this.prisma.outboxEntity.update({
      where: { id: task.id },
      data: {
        status: newStatus,
        lastError: errorMessage,
        errorCount: newErrorCount,
        nextRetryAt: newStatus === 'PENDING' ? nextRetryAt : null,
        processingStartedAt: null, // Release the lock
      },
    });

    this.metrics.recordFailure(task.type, task.attempts);
  }

  /**
   * Manual retry for dead letter events
   * Useful for operational recovery
   */
  async retryDeadLetters(limit = 100): Promise<number> {
    const result = await this.prisma.outboxEntity.updateMany({
      where: {
        status: 'DEAD_LETTER' as OutboxStatus,
      },
      data: {
        status: 'PENDING' as OutboxStatus,
        attempts: 0,
        errorCount: 0,
        lastError: null,
        nextRetryAt: new Date(),
      },
      // updateMany doesn't support take in Prisma
    });

    this.logger.log({ count: result.count }, `Reset ${result.count} dead letter events for retry`);
    return result.count;
  }
}
