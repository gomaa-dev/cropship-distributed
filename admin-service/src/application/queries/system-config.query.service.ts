import { Injectable, Inject } from '@nestjs/common';
import { ISystemConfigReadRepository } from '../../domain/contracts/config-read.repository.interface';
import { CONFIG_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class SystemConfigQueryService {
  constructor(
    @Inject(CONFIG_READ_REPO_TOKEN)
    private readonly readRepo: ISystemConfigReadRepository,
  ) {}

  async findByKey(key: string) {
    return this.readRepo.findByKey(key);
  }

  async findAll() {
    return this.readRepo.findAll();
  }
}

