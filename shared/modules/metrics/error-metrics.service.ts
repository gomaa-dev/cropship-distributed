// ============================================================================
// ERROR METRICS SERVICE
// ============================================================================
import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';
import { Counter } from 'prom-client';
import { REDIS_CLIENT } from '@shared/modules/cache/constants/cache.constants';

import { BaseMetricsService } from '@shared/modules/metrics/base-metrics.service';
import { PrometheusService } from '@shared/modules/metrics/prometheus.service';

import { ErrorCategory } from '../exception/types/error-category.enum';

@Injectable()
export class ErrorMetricsService extends BaseMetricsService {
  private readonly ERROR_METRICS_PREFIX = 'error_metrics:';
  private readonly RATE_LIMIT_PREFIX = 'rate_limit:';
  private readonly ERROR_WINDOW_MS = 60000;
  private readonly MAX_ERRORS_PER_IP = 50;

  private readonly errorCounter: Counter;

  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    private readonly prometheus: PrometheusService,
  ) {
    super(ErrorMetricsService.name);
    const registry = this.prometheus.getRegistry();

    this.errorCounter = new Counter({
      name: 'cropship_errors_total',
      help: 'Total number of errors recorded',
      labelNames: ['type', 'statusCode', 'category'],
      registers: [registry],
    });
  }

  async recordError(
    errorType: string,
    statusCode: number,
    category: ErrorCategory,
    ip?: string,
  ): Promise<void> {
    const timestamp = Date.now();
    const key = `${this.ERROR_METRICS_PREFIX}${errorType}:${statusCode}`;

    const pipeline = this.redis.pipeline();
    pipeline.incr(key);
    pipeline.expire(key, 3600);

    if (ip) {
      const rateLimitKey = `${this.RATE_LIMIT_PREFIX}${ip}`;
      pipeline.zadd(rateLimitKey, timestamp, `${timestamp}-${Math.random()}`);
      pipeline.zremrangebyscore(rateLimitKey, 0, timestamp - this.ERROR_WINDOW_MS);
      pipeline.expire(rateLimitKey, 120);
    }

    await pipeline.exec();

    // Update Prometheus
    this.errorCounter.inc({ type: errorType, statusCode: statusCode.toString(), category });
  }

  async isIPRateLimited(ip: string): Promise<boolean> {
    const rateLimitKey = `${this.RATE_LIMIT_PREFIX}${ip}`;
    const now = Date.now();
    const windowStart = now - this.ERROR_WINDOW_MS;
    const errorCount = await this.redis.zcount(rateLimitKey, windowStart, now);
    return errorCount >= this.MAX_ERRORS_PER_IP;
  }

  async getErrorStats(): Promise<Record<string, number>> {
    const pattern = `${this.ERROR_METRICS_PREFIX}*`;
    const keys = await this.scanKeys(pattern);

    if (keys.length === 0) return {};

    const values = await this.redis.mget(...keys);
    const stats: Record<string, number> = {};

    keys.forEach((key, index) => {
      const shortKey = key.replace(this.ERROR_METRICS_PREFIX, '');
      stats[shortKey] = parseInt(values[index] || '0');
    });

    return stats;
  }

  async getIPErrorCount(ip: string): Promise<number> {
    const rateLimitKey = `${this.RATE_LIMIT_PREFIX}${ip}`;
    const now = Date.now();
    const windowStart = now - this.ERROR_WINDOW_MS;
    return await this.redis.zcount(rateLimitKey, windowStart, now);
  }

  async getTopErrors(limit = 10): Promise<Array<{ type: string; count: number }>> {
    const stats = await this.getErrorStats();

    return Object.entries(stats)
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  async getMetrics(): Promise<Record<string, unknown>> {
    const stats = await this.getErrorStats();
    const topErrors = await this.getTopErrors();

    return {
      stats,
      topErrors,
      windowMs: this.ERROR_WINDOW_MS,
      maxErrorsPerIp: this.MAX_ERRORS_PER_IP,
    };
  }

  async reset(): Promise<void> {
    const patterns = [`${this.ERROR_METRICS_PREFIX}*`, `${this.RATE_LIMIT_PREFIX}*`];

    for (const pattern of patterns) {
      const keys = await this.scanKeys(pattern);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    }
  }

  private async scanKeys(pattern: string): Promise<string[]> {
    const keys: string[] = [];
    const stream = this.redis.scanStream({ match: pattern, count: 100 });

    return new Promise((resolve, reject) => {
      stream.on('data', (chunk: string[]) => keys.push(...chunk));
      stream.on('end', () => resolve(keys));
      stream.on('error', reject);
    });
  }
}

