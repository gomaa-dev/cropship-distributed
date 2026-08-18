import { Logger } from '@nestjs/common';

/**
 * Base abstract class for all module-specific metrics services.
 * Provides unified utility methods for metrics calculations and common logging.
 */
export abstract class BaseMetricsService {
  protected readonly logger: Logger;

  constructor(context: string) {
    this.logger = new Logger(context);
  }

  /**
   * Records a latency value in a sliding window (array).
   * Ensures the array does not exceed maxSize.
   */
  protected recordLatency(store: number[], duration: number, maxSize: number = 1000): void {
    store.push(duration);
    if (store.length > maxSize) {
      store.shift();
    }
  }

  /**
   * Calculates the average of an array of numbers.
   */
  protected calculateAverage(values: number[]): number {
    if (values.length === 0) return 0;
    const sum = values.reduce((acc, val) => acc + val, 0);
    return sum / values.length;
  }

  /**
   * Calculates a specific percentile (e.g., 50, 95, 99) for a given array of values.
   */
  protected calculatePercentile(values: number[], percentile: number): number {
    if (values.length === 0) return 0;
    const sorted = [...values].sort((a, b) => a - b);
    const index = Math.ceil((percentile / 100) * sorted.length) - 1;
    return sorted[index] ?? 0;
  }

  /**
   * Calculates the success rate percentage.
   */
  protected calculateSuccessRate(success: number, total: number): number {
    if (total === 0) return 0;
    return (success / total) * 100;
  }

  /**
   * Abstract method that must be implemented by subclasses to return current metrics.
   */
  abstract getMetrics(): Record<string, unknown> | Promise<Record<string, unknown>>;

  /**
   * Optional abstract method for resetting metrics state (e.g., counters, histograms).
   */
  abstract reset(): void | Promise<void>;
}
