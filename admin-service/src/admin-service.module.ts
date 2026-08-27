import { LegalService } from './application/use-cases/legal.service';
import { LegalController } from './api/controllers/legal.controller';
import { Module } from '@nestjs/common';
import { AdminGrpcController } from './api/controllers/admin-grpc.controller';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { AdminReadRepository } from './infrastructure/persistence/repositories/admin-read.repository';
import { CaseReadRepository } from './infrastructure/persistence/repositories/case-read.repository';
import { SystemConfigReadRepository } from './infrastructure/persistence/repositories/config-read.repository';
import { AdminRepository } from './infrastructure/persistence/repositories/admin.repository';
import { CaseRepository } from './infrastructure/persistence/repositories/case.repository';
import { DepartmentRepository } from './infrastructure/persistence/repositories/department.repository';
import { ConfigRepository } from './infrastructure/persistence/repositories/config.repository';

import { AdminQueryService } from './application/queries/admin.query.service';
import { CaseQueryService } from './application/queries/case.query.service';
import { SystemConfigQueryService } from './application/queries/system-config.query.service';

import {
  ADMIN_READ_REPO_TOKEN,
  CASE_READ_REPO_TOKEN,
  CONFIG_READ_REPO_TOKEN,
  ADMIN_REPO_TOKEN,
  CASE_REPO_TOKEN,
  CONFIG_REPO_TOKEN,
  DEPARTMENT_REPO_TOKEN,
  LEGAL_REPO_TOKEN,
} from './domain/contracts/repository-tokens';

@Module({
  controllers: [
    LegalController,AdminGrpcController],
  providers: [
    LegalService,
    PrismaService,
    AdminQueryService,
    CaseQueryService,
    SystemConfigQueryService,
    { provide: ADMIN_REPO_TOKEN, useClass: AdminRepository },
    { provide: CASE_REPO_TOKEN, useClass: CaseRepository },
    { provide: DEPARTMENT_REPO_TOKEN, useClass: DepartmentRepository },
    { provide: CONFIG_REPO_TOKEN, useClass: ConfigRepository },
    { provide: ADMIN_READ_REPO_TOKEN, useClass: AdminReadRepository },
    { provide: CASE_READ_REPO_TOKEN, useClass: CaseReadRepository },
    { provide: CONFIG_READ_REPO_TOKEN, useClass: SystemConfigReadRepository },
  ],
})
export class AdminServiceModule {}
