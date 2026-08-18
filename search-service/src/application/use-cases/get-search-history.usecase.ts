import { Injectable } from '@nestjs/common';

import { SearchHistoryRepository } from '../../infra/repos/search-history.repository';

@Injectable()
export class GetSearchHistoryUseCase {
  constructor(private readonly repository: SearchHistoryRepository) {}

  async execute(userId: string) {
    return this.repository.findByUserId(userId);
  }
}

