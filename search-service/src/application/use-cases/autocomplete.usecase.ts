import { Injectable, Inject } from '@nestjs/common';
import type { ISearchRepository } from '../../domain/contracts/search.repository.interface';
import { AutocompleteSuggestions } from '../../domain/contracts/search.repository.interface';
import { AutocompleteDto } from '../../application/dtos/autocomplete.dto';
import { SearchTerm } from '../../domain/aggregates/value-objects/search-term.vo';

@Injectable()
export class AutocompleteUseCase {
  constructor(
    @Inject('ISearchRepository')
    private readonly searchRepo: ISearchRepository,
  ) {}

  async execute(dto: AutocompleteDto): Promise<AutocompleteSuggestions> {
    const searchTerm = SearchTerm.create(dto.q || '');
    
    return this.searchRepo.autocomplete(searchTerm.toString());
  }
}



