import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { IAdminAuditLogReadRepository } from '../../domain/contracts/admin-audit-log-read-repository.interface';

export interface AuditLogsQueryPayload {
  page?: number;
  limit?: number;
  adminId?: string;
  action?: string;
}

export interface AuditLogDetailsPayload {
  logId: string;
}

@Controller()
export class AuditManagementGrpcController {
  constructor(
    @Inject(IAdminAuditLogReadRepository)
    private readonly auditLogReadRepo: IAdminAuditLogReadRepository,
  ) {}

  @GrpcMethod('AdminService', 'AuditManagementGetLogs')
  async getLogs(data: AuditLogsQueryPayload) {
    return this.auditLogReadRepo.getLogs({
      page: data?.page,
      limit: data?.limit,
      adminId: data?.adminId,
      action: data?.action,
    });
  }

  @GrpcMethod('AdminService', 'AuditManagementGetLogDetails')
  async getLogDetails(data: AuditLogDetailsPayload) {
    return this.auditLogReadRepo.getLogDetails(data.logId);
  }
}
