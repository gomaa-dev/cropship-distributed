import { AutocompleteUseCase } from '../../../application/use-cases/autocomplete.usecase';
import { ISearchRepository } from '../../../domain/contracts/search-repository.interface';

describe('AutocompleteUseCase', () => {
  let useCase: AutocompleteUseCase;
  let searchRepo: jest.Mocked<ISearchRepository>;

  beforeEach(() => {
    searchRepo = {
      autocomplete: jest.fn(),
    } as any;

    useCase = new AutocompleteUseCase(searchRepo);
  });

  it('should throw exception when query is empty', async () => {
    await expect(useCase.execute({ q: '' })).rejects.toThrow();
  });

  it('should return suggestions when query is provided', async () => {
    const suggestions = { 
      products: [{ id: '1', nameAr: 'تفاح', nameEn: 'Apple' }], 
      categories: [], 
    };
    
    searchRepo.autocomplete.mockResolvedValue(suggestions);

    const result = await useCase.execute({ q: 'app' });

    expect(result.products).toEqual(suggestions.products);
    expect(searchRepo.autocomplete).toHaveBeenCalledWith('app');
  });
});
