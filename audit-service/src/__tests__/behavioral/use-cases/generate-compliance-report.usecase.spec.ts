import { AuditQueryService } from '@modules/audit/application/query-services/audit-query.service';
import { ComplianceReportType } from '@modules/audit/api/dtos/requests/generate-report.dto';

describe('Generate Compliance Report Behavioral', () => {
  let queryService: AuditQueryService;
  let prisma: any;
  let hashChainService: any;
  let tieredStorageConfig: any;

  beforeEach(() => {
    prisma = {
      criticalAudit: { count: jest.fn().mockResolvedValue(10), findMany: jest.fn().mockResolvedValue([]) },
      securityAudit: { count: jest.fn().mockResolvedValue(20), groupBy: jest.fn().mockResolvedValue([]) },
      activityLog: { count: jest.fn().mockResolvedValue(30) },
    };
    hashChainService = { validateChain: jest.fn().mockReturnValue(true) };
    tieredStorageConfig = { isHot: jest.fn().mockReturnValue(true), isWarm: jest.fn(), isCold: jest.fn() };
    queryService = new AuditQueryService(prisma, hashChainService, tieredStorageConfig);
  });

  it('should generate a summary report for a given period', async () => {
    const dto = {
      type: ComplianceReportType.SOC2,
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-01-31'),
    };

    const report = await queryService.generateComplianceReport(dto);

    expect(report.type).toBe(ComplianceReportType.SOC2);
    expect(report.summary.totalCriticalEvents).toBe(10);
    expect(report.summary.totalSecurityEvents).toBe(20);
    expect(report.integrityStatus.chainValid).toBe(true);
  });
});
