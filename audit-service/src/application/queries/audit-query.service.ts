import { Injectable, Inject } from '@nestjs/common';
import { IAuditReadRepository } from '../../domain/contracts/audit-read.repository.interface';
import { AUDIT_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class AuditQueryService {
  constructor(
    @Inject(AUDIT_READ_REPO_TOKEN)
    private readonly auditReadRepo: IAuditReadRepository,
  ) {}

  async getRecentCritical(limit = 10): Promise<any[]> {
    return this.auditReadRepo.getRecentCritical(limit);
  }
}

