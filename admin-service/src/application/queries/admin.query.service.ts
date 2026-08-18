import { Injectable, Inject } from '@nestjs/common';
import { IAdminReadRepository } from '../../domain/contracts/admin-read.repository.interface';
import { ADMIN_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class AdminQueryService {
  constructor(
    @Inject(ADMIN_READ_REPO_TOKEN)
    private readonly readRepo: IAdminReadRepository,
  ) {}

  async findById(id: string) {
    return this.readRepo.findById(id);
  }

  async findByEmail(email: string) {
    return this.readRepo.findByEmail(email);
  }

  async findMany(params?: { limit?: number; offset?: number }) {
    return this.readRepo.findAll(params);
  }
}

