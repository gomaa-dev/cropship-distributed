import { BaseMetricsService } from '@shared/modules/metrics/base-metrics.service';

class TestMetricsService extends BaseMetricsService {
  public store: number[] = [];

  constructor() {
    super('TestMetricsService');
  }

  public callRecordLatency(duration: number, maxSize?: number): void {
    this.recordLatency(this.store, duration, maxSize);
  }

  public callCalculateAverage(values: number[]): number {
    return this.calculateAverage(values);
  }

  public callCalculatePercentile(values: number[], percentile: number): number {
    return this.calculatePercentile(values, percentile);
  }

  public callCalculateSuccessRate(success: number, total: number): number {
    return this.calculateSuccessRate(success, total);
  }

  getMetrics(): Record<string, unknown> {
    return {};
  }

  reset(): void {
    this.store = [];
  }
}

describe('BaseMetricsService', () => {
  let service: TestMetricsService;

  beforeEach(() => {
    service = new TestMetricsService();
  });

  describe('recordLatency', () => {
    it('should add a value to the store', () => {
      service.callRecordLatency(100);
      expect(service.store).toEqual([100]);
    });

    it('should evict the oldest value if maxSize is exceeded', () => {
      service.callRecordLatency(1, 2);
      service.callRecordLatency(2, 2);
      service.callRecordLatency(3, 2);
      expect(service.store).toEqual([2, 3]);
    });
  });

  describe('calculateAverage', () => {
    it('should calculate the average of multiple values', () => {
      expect(service.callCalculateAverage([10, 20, 30])).toBe(20);
    });

    it('should return 0 for an empty array', () => {
      expect(service.callCalculateAverage([])).toBe(0);
    });
  });

  describe('calculatePercentile', () => {
    const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    it('should calculate the 50th percentile (median)', () => {
      expect(service.callCalculatePercentile(values, 50)).toBe(5);
    });

    it('should calculate the 90th percentile', () => {
      expect(service.callCalculatePercentile(values, 90)).toBe(9);
    });

    it('should calculate the 100th percentile', () => {
      expect(service.callCalculatePercentile(values, 100)).toBe(10);
    });

    it('should return 0 for an empty array', () => {
      expect(service.callCalculatePercentile([], 95)).toBe(0);
    });
  });

  describe('calculateSuccessRate', () => {
    it('should calculate the success rate as a percentage', () => {
      expect(service.callCalculateSuccessRate(8, 10)).toBe(80);
    });

    it('should return 0 if total is 0', () => {
      expect(service.callCalculateSuccessRate(5, 0)).toBe(0);
    });
  });
});
