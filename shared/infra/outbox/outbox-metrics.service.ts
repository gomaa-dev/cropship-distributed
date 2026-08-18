import { Injectable } from '@nestjs/common';
import { Counter, Gauge } from 'prom-client';

import { BaseMetricsService } from '@shared/modules/metrics/base-metrics.service';
import { PrometheusService } from '@shared/modules/metrics/prometheus.service';

import { PrismaService } from '../../modules/database/prisma.service';

@Injectable()
export class OutboxMetricsService extends BaseMetricsService {
  private readonly batchCounter: Counter;
  private readonly eventsGauge: Gauge;
  private readonly eventsProcessedCounter: Counter;

  // In-memory metrics (reset on restart)
  private metrics = {
    batchesProcessed: 0,
    eventsProcessed: 0,
    eventsSucceeded: 0,
    eventsFailed: 0,
    deadLetters: 0,
    skippedCycles: 0,
    fatalErrors: 0,
    totalProcessingTime: 0,
    eventTypeCounts: new Map<string, number>(),
    eventTypeLatencies: new Map<string, number[]>(),
  };

  constructor(
    private readonly prisma: PrismaService,
    private readonly prometheus: PrometheusService,
  ) {
    super(OutboxMetricsService.name);
    const registry = this.prometheus.getRegistry();

    this.batchCounter = new Counter({
      name: 'cropship_outbox_batches_total',
      help: 'Total number of outbox batches processed',
      registers: [registry],
    });

    this.eventsProcessedCounter = new Counter({
      name: 'cropship_outbox_events_processed_total',
      help: 'Total number of outbox events processed',
      labelNames: ['status', 'eventType'],
      registers: [registry],
    });

    this.eventsGauge = new Gauge({
      name: 'cropship_outbox_queue_events',
      help: 'Current number of events in outbox queue by status',
      labelNames: ['status'],
      registers: [registry],
    });
  }

  recordBatch(count: number, duration: number): void {
    this.metrics.batchesProcessed++;
    this.metrics.eventsProcessed += count;
    this.metrics.totalProcessingTime += duration;
    this.batchCounter.inc();
  }

  recordSuccess(eventType: string, duration: number): void {
    this.metrics.eventsSucceeded++;

    // Track per-event-type metrics
    this.metrics.eventTypeCounts.set(
      eventType,
      (this.metrics.eventTypeCounts.get(eventType) || 0) + 1,
    );

    const latencies = this.metrics.eventTypeLatencies.get(eventType) || [];
    this.recordLatency(latencies, duration, 1000);
    this.metrics.eventTypeLatencies.set(eventType, latencies);

    this.eventsProcessedCounter.inc({ status: 'success', eventType });
  }

  recordFailure(eventType: string, attempts: number): void {
    this.metrics.eventsFailed++;
    this.eventsProcessedCounter.inc({ status: 'failed', eventType });
  }

  recordDeadLetter(eventType: string): void {
    this.metrics.deadLetters++;
    this.eventsProcessedCounter.inc({ status: 'dead_letter', eventType });
  }

  recordSkippedCycle(): void {
    this.metrics.skippedCycles++;
  }

  recordFatalError(): void {
    this.metrics.fatalErrors++;
  }

  /**
   * Get current queue health metrics
   */
  async getQueueHealth(): Promise<{
    pending: number;
    processing: number;
    oldestPending: Date | null;
    processingLag: number | null;
    deadLetters: number;
  }> {
    const [stats, oldest] = await Promise.all([
      this.prisma.outboxEntity.groupBy({
        by: ['status'],
        _count: true,
      }),
      this.prisma.outboxEntity.findFirst({
        where: { status: 'PENDING' },
        orderBy: { createdAt: 'asc' },
        select: { createdAt: true },
      }),
    ]);

    const statusCounts = Object.fromEntries(stats.map((s) => [s.status, s._count]));

    // Update Prometheus Gauges
    this.eventsGauge.set({ status: 'PENDING' }, statusCounts['PENDING'] || 0);
    this.eventsGauge.set({ status: 'PROCESSING' }, statusCounts['PROCESSING'] || 0);
    this.eventsGauge.set({ status: 'DEAD_LETTER' }, statusCounts['DEAD_LETTER'] || 0);

    const processingLag = oldest ? Date.now() - oldest.createdAt.getTime() : null;

    return {
      pending: statusCounts['PENDING'] || 0,
      processing: statusCounts['PROCESSING'] || 0,
      oldestPending: oldest?.createdAt || null,
      processingLag,
      deadLetters: statusCounts['DEAD_LETTER'] || 0,
    };
  }

  /**
   * Get runtime metrics
   */
  getRuntimeMetrics() {
    const avgBatchSizeDirect =
      this.metrics.batchesProcessed > 0
        ? this.metrics.eventsProcessed / this.metrics.batchesProcessed
        : 0;

    const avgProcessingTime =
      this.metrics.batchesProcessed > 0
        ? this.metrics.totalProcessingTime / this.metrics.batchesProcessed
        : 0;

    return {
      batches: {
        processed: this.metrics.batchesProcessed,
        avgSize: Math.round(avgBatchSizeDirect * 100) / 100,
        avgDuration: Math.round(avgProcessingTime),
      },
      events: {
        processed: this.metrics.eventsProcessed,
        succeeded: this.metrics.eventsSucceeded,
        failed: this.metrics.eventsFailed,
        deadLetters: this.metrics.deadLetters,
        successRate: this.calculateSuccessRate(
          this.metrics.eventsSucceeded,
          this.metrics.eventsProcessed,
        ),
      },
      system: {
        skippedCycles: this.metrics.skippedCycles,
        fatalErrors: this.metrics.fatalErrors,
      },
    };
  }

  /**
   * Get per-event-type statistics
   */
  getEventTypeStats() {
    const stats: any[] = [];

    for (const [eventType, count] of this.metrics.eventTypeCounts.entries()) {
      const latencies = this.metrics.eventTypeLatencies.get(eventType) || [];
      const avgLatency = this.calculateAverage(latencies);
      const p95Latency = this.calculatePercentile(latencies, 95);

      stats.push({
        eventType,
        count,
        avgLatency: Math.round(avgLatency),
        p95Latency: Math.round(p95Latency),
      });
    }

    return stats.sort((a, b) => b.count - a.count);
  }

  async getMetrics(): Promise<Record<string, unknown>> {
    const [queueHealth, runtime, eventTypes] = await Promise.all([
      this.getQueueHealth(),
      Promise.resolve(this.getRuntimeMetrics()),
      Promise.resolve(this.getEventTypeStats()),
    ]);

    return {
      queue: queueHealth,
      runtime: runtime,
      eventTypes: eventTypes,
    };
  }

  reset(): void {
    this.metrics = {
      batchesProcessed: 0,
      eventsProcessed: 0,
      eventsSucceeded: 0,
      eventsFailed: 0,
      deadLetters: 0,
      skippedCycles: 0,
      fatalErrors: 0,
      totalProcessingTime: 0,
      eventTypeCounts: new Map<string, number>(),
      eventTypeLatencies: new Map<string, number[]>(),
    };
  }
}
