import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CriticalAuditSchema } from './infrastructure/persistence/schemas/critical-audit.schema';
import { SecurityAuditSchema } from './infrastructure/persistence/schemas/security-audit.schema';
import { ActivityLogSchema } from './infrastructure/persistence/schemas/activity-log.schema';
import { AuditSummarySchema } from './infrastructure/persistence/schemas/audit-summary.schema';
import { CriticalAuditRepository } from './infrastructure/persistence/repositories/critical-audit.repository';
import { SecurityAuditRepository } from './infrastructure/persistence/repositories/security-audit.repository';
import { ActivityLogRepository } from './infrastructure/persistence/repositories/activity-log.repository';
import { AuditSummaryRepository } from './infrastructure/persistence/repositories/audit-summary.repository';
import { AuditReadRepository } from './infrastructure/persistence/repositories/audit-read.repository';
import { RecordCriticalAuditUseCase } from './application/use-cases/record-critical-audit.use-case';
import { RecordSecurityAuditUseCase } from './application/use-cases/record-security-audit.use-case';
import { RecordActivityLogUseCase } from './application/use-cases/record-activity-log.use-case';
import { ProcessGdprErasureUseCase } from './application/use-cases/process-gdpr-erasure.use-case';
import { AuditQueryService } from './application/queries/audit-query.service';
import { AuditEventConsumer } from './infrastructure/kafka/consumers/audit-event.consumer';
import { AuditGrpcController } from './api/controllers/audit-grpc.controller';
import { AUDIT_READ_REPO_TOKEN } from './domain/contracts/repository-tokens';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/audit_db'),
    MongooseModule.forFeature([
      { name: 'CriticalAudit', schema: CriticalAuditSchema },
      { name: 'SecurityAudit', schema: SecurityAuditSchema },
      { name: 'ActivityLog', schema: ActivityLogSchema },
      { name: 'AuditSummary', schema: AuditSummarySchema },
    ]),
  ],
  controllers: [AuditGrpcController, AuditEventConsumer],
  providers: [
    CriticalAuditRepository,
    { provide: 'ICriticalAuditRepository', useClass: CriticalAuditRepository },
    SecurityAuditRepository,
    { provide: 'ISecurityAuditRepository', useClass: SecurityAuditRepository },
    ActivityLogRepository,
    { provide: 'IActivityLogRepository', useClass: ActivityLogRepository },
    AuditSummaryRepository,
    { provide: 'IAuditSummaryRepository', useClass: AuditSummaryRepository },
    AuditReadRepository,
    { provide: AUDIT_READ_REPO_TOKEN, useClass: AuditReadRepository },
    { provide: 'AUDIT_READ_REPOSITORY', useClass: AuditReadRepository },
    RecordCriticalAuditUseCase,
    RecordSecurityAuditUseCase,
    RecordActivityLogUseCase,
    ProcessGdprErasureUseCase,
    AuditQueryService,
  ],
})
export class AuditServiceModule {}
