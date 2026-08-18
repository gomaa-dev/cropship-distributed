import { WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { DomainJobData } from '@shared/infra/events/domain-job-data.interface';
import { QueueIdempotencyGuard } from '@shared/modules/cache/guards/queue-idempotency.guard';
import { Job } from 'bullmq';

/**
 * ProcessorLogContext
 * Standardized logging context for BullMQ processors.
 */
export interface ProcessorLogContext {
  eventId: string;
  eventName: string;
  jobId: string | undefined;
  aggregateId: string;
  attempt: number;
}

/**
 * BaseDomainProcessor
 * Abstract base class for all BullMQ domain event processors.
 * Enforces consistent logging, idempotency, and error handling.
 */
export abstract class BaseDomainProcessor<T = unknown> extends WorkerHost {
  protected readonly logger = new Logger(this.constructor.name);
  protected abstract readonly idempotencyPrefix: string;

  constructor(protected readonly guard: QueueIdempotencyGuard) {
    super();
  }

  /**
   * Internal routing logic for the processor.
   * Subclasses must implement this to dispatch to specific handlers.
   */
  protected abstract handleEvent(data: DomainJobData<T>): Promise<void>;

  /**
   * Main process loop provided by BullMQ.
   */
  async process(job: Job<DomainJobData<T>>): Promise<void> {
    const { eventName, eventId, aggregateId } = job.data;

    if (!eventId) {
      this.logger.error({ eventName, id: job.id }, `[${eventName}] Job ${job.id} is missing eventId — discarding`);
      return;
    }

    const logContext: ProcessorLogContext = {
      eventId,
      eventName,
      jobId: job.id,
      aggregateId,
      attempt: job.attemptsMade + 1,
    };

    const idempotencyKey = `${this.idempotencyPrefix}:${eventId}`;

    if (!(await this.guard.canProcess(idempotencyKey))) {
      this.logger.warn({ ...logContext }, `Execution blocked: Event already in progress or completed`);
      return;
    }

    try {
      this.logger.log({ ...logContext }, `Processing event: ${eventName}`);

      await this.handleEvent(job.data);

      await this.guard.complete(idempotencyKey);
      this.logger.log({ ...logContext }, `Successfully processed: ${eventName}`);

      await this.onProcessingSuccess(job.data, logContext);
    } catch (error) {
      await this.guard.fail(idempotencyKey);
      this.logger.error(
        {
          ...logContext,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Failed to process: ${eventName}`,
      );

      await this.onProcessingError(error, job.data, logContext);
      throw error;
    }
  }

  /**
   * Optional hook called after successful processing and idempotency completion.
   */
  protected async onProcessingSuccess(
    data: DomainJobData<T>,
    logContext: ProcessorLogContext,
  ): Promise<void> {}

  /**
   * Optional hook called after processing failure and idempotency reset.
   */
  protected async onProcessingError(
    error: unknown,
    data: DomainJobData<T>,
    logContext: ProcessorLogContext,
  ): Promise<void> {}
}
