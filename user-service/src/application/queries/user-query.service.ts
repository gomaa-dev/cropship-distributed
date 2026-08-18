import { Injectable, Inject } from '@nestjs/common';
import { IUserReadRepository } from '../../domain/contracts/user-read.repository.interface';
import { USER_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class UserQueryService {
  constructor(
    @Inject(USER_READ_REPO_TOKEN)
    private readonly userReadRepo: IUserReadRepository,
  ) {}

  async findRawById(id: string): Promise<any | null> {
    return this.userReadRepo.findRawById(id);
  }

  async findRawByEmail(email: string): Promise<any | null> {
    return this.userReadRepo.findRawByEmail(email);
  }

  async list(params?: { limit?: number; page?: number }): Promise<any> {
    return this.userReadRepo.list({ limit: params?.limit || 10, page: 1, sortBy: 'createdAt', orderBy: 'desc' });
  }
}






