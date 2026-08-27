import { Test, TestingModule } from '@nestjs/testing';
import { SearchProductsUseCase } from '../../../application/use-cases/search-products.usecase';
import { SearchRepository } from '../../../infra/repos/search.repository';
import { SearchHistoryRepository } from '../../../infra/repos/search-history.repository';
import { SearchAnalyticsRepository } from '../../../infra/repos/search-analytics.repository';
import { SearchProductsDto } from '../../../api/dtos/search-products.dto';

describe('SearchProductsUseCase Behavioral', () => {
  let useCase: SearchProductsUseCase;
  let searchRepo: jest.Mocked<SearchRepository>;
  let historyRepo: jest.Mocked<SearchHistoryRepository>;
  let analyticsRepo: jest.Mocked<SearchAnalyticsRepository>;

  beforeEach(async () => {
    searchRepo = {
      searchProducts: jest.fn(),
    } as any;
    historyRepo = {
      save: jest.fn(),
    } as any;
    analyticsRepo = {
      upsertSearchTerm: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SearchProductsUseCase,
        { provide: 'ISearchRepository', useValue: searchRepo },
        { provide: SearchHistoryRepository, useValue: historyRepo },
        { provide: 'ISearchAnalyticsRepository', useValue: analyticsRepo },
      ],
    }).compile();

    useCase = module.get<SearchProductsUseCase>(SearchProductsUseCase);
  });

  it('should return search results and record analytics and history', async () => {
    const dto: SearchProductsDto = {
      q: 'tomato',
      sort: 'relevance',
      page: 1,
      limit: 20,
    };
    const userId = 'user-123';

    searchRepo.searchProducts.mockResolvedValue({
      data: [{ id: 'p-1', name: 'Tomato' } as any],
      meta: { total: 1, page: 1, limit: 20, totalPages: 1 },
    });

    const result = await useCase.execute(dto, userId);

    expect(result.data).toHaveLength(1);
    expect(searchRepo.searchProducts).toHaveBeenCalledWith('tomato', expect.anything(), 'relevance', expect.anything());
    expect(analyticsRepo.upsertSearchTerm).toHaveBeenCalledWith('tomato', false);
    expect(historyRepo.save).toHaveBeenCalledWith(userId, 'tomato', 1);
  });

  it('should not record history for unauthenticated users', async () => {
    const dto: SearchProductsDto = {
      q: 'tomato',
      sort: 'relevance',
      page: 1,
      limit: 20,
    };

    searchRepo.searchProducts.mockResolvedValue({
      data: [],
      meta: { total: 0, page: 1, limit: 20, totalPages: 0 },
    });

    await useCase.execute(dto);

    expect(historyRepo.save).not.toHaveBeenCalled();
    expect(analyticsRepo.upsertSearchTerm).toHaveBeenCalledWith('tomato', true);
  });
});
