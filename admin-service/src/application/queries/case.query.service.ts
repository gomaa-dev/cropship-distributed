import { Injectable, Inject } from '@nestjs/common';
import { ICaseReadRepository } from '../../domain/contracts/case-read.repository.interface';
import { CASE_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class CaseQueryService {
  constructor(
    @Inject(CASE_READ_REPO_TOKEN)
    private readonly readRepo: ICaseReadRepository,
  ) {}

  async findById(id: string) {
    return this.readRepo.findById(id);
  }

  async findByAssignee(adminId: string) {
    return this.readRepo.findByAssignee(adminId);
  }

  async findMany(params?: { status?: string; limit?: number; offset?: number }) {
    return this.readRepo.findAll(params);
  }
}

