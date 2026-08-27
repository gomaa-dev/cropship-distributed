import { AnalyticsTrendingJob } from '../../../infra/jobs/analytics-trending.job';
import { ISearchAnalyticsRepository } from '../../../domain/contracts/search-analytics-repository.interface';
import { PopularSearchesCacheService } from '../../../infra/services/popular-searches-cache.service';

describe('AnalyticsTrendingJob (Manual Trigger)', () => {
  let job: AnalyticsTrendingJob;
  let analyticsRepo: jest.Mocked<ISearchAnalyticsRepository>;
  let popularCache: jest.Mocked<PopularSearchesCacheService>;

  beforeEach(() => {
    analyticsRepo = {
      getTopSearches: jest.fn(),
    } as any;

    popularCache = {
      setPopularSearches: jest.fn(),
    } as any;

    job = new AnalyticsTrendingJob(analyticsRepo, popularCache);
  });

  it('should manually trigger aggregation and update cache', async () => {
    // 1. Setup mock data in repository
    const mockTopSearches = [
      { term: 'iphone', count: 150, weeklyCount: 50 },
      { term: 'laptop', count: 120, weeklyCount: 30 },
      { term: 'headphones', count: 100, weeklyCount: 20 },
    ];
    analyticsRepo.getTopSearches.mockResolvedValue(mockTopSearches);

    // 2. Execute the job manually
    await job.process({ name: 'manual-trigger' } as any);

    // 3. Verify repository was called
    expect(analyticsRepo.getTopSearches).toHaveBeenCalledWith(20);

    // 4. Verify cache was updated with the correct terms
    expect(popularCache.setPopularSearches).toHaveBeenCalledWith([
      { term: 'iphone' },
      { term: 'laptop' },
      { term: 'headphones' },
    ]);
    
    console.log('✅ Manual trigger successful: Redis cache updated with top searches.');
  });
});
