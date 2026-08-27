import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AuditQueryService } from '../../application/queries/audit-query.service';
import { ProcessGdprErasureUseCase } from '../../application/use-cases/process-gdpr-erasure.use-case';
import { ProcessGdprErasureDto, QueryAuditDto } from '@shared/dtos/audit';

@Controller()
export class AuditGrpcController {
  constructor(
    private readonly auditQueryService: AuditQueryService,
    private readonly processGdprErasureUseCase: ProcessGdprErasureUseCase,
  ) {}

  @GrpcMethod('AuditService', 'AuditGetRecentCritical')
  async getRecentCritical(data: { limit?: number }) {
    return this.auditQueryService.getRecentCritical(data?.limit ?? 10);
  }

  @GrpcMethod('AuditService', 'AuditProcessGdprErasure')
  async processGdprErasure(data: ProcessGdprErasureDto) {
    await this.processGdprErasureUseCase.execute(data.userId, data.reason);
    return { success: true, message: `GDPR erasure processed for user ${data.userId}` };
  }
}
