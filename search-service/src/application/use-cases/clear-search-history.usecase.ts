import { Injectable } from '@nestjs/common';

import { SearchHistoryRepository } from '../../infrastructure/persistence/repositories/search-history.repository';

@Injectable()
export class ClearSearchHistoryUseCase {
  constructor(private readonly repository: SearchHistoryRepository) {}

  async execute(userId: string): Promise<void> {
    await this.repository.clearByUserId(userId);
  }
}

