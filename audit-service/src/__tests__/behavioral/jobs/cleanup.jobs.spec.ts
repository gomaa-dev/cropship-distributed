import { SecurityAuditCleanupJob } from '@modules/audit/infra/jobs/security-audit-cleanup.job';
import { ActivityLogCleanupJob } from '@modules/audit/infra/jobs/activity-log-cleanup.job';

describe('Cleanup Jobs Behavioral', () => {
  let prisma: any;

  beforeEach(() => {
    prisma = {
      securityAudit: { findMany: jest.fn().mockResolvedValue([]), deleteMany: jest.fn().mockResolvedValue({ count: 0 }) },
      activityLog: { deleteMany: jest.fn().mockResolvedValue({ count: 5 }) },
      auditSummary: { create: jest.fn().mockResolvedValue({}) },
    };
  });

  it('SecurityAuditCleanupJob should summarize and delete expired records', async () => {
    prisma.securityAudit.findMany.mockResolvedValue([
      { id: '1', eventType: 'LOGIN_FAILED', userId: 'u1', expiresAt: new Date() }
    ]);
    prisma.securityAudit.deleteMany.mockResolvedValue({ count: 1 });

    const job = new SecurityAuditCleanupJob(prisma);
    await job.execute();

    expect(prisma.auditSummary.create).toHaveBeenCalled();
    expect(prisma.securityAudit.deleteMany).toHaveBeenCalled();
  });

  it('ActivityLogCleanupJob should delete expired records', async () => {
    const job = new ActivityLogCleanupJob(prisma);
    await job.execute();

    expect(prisma.activityLog.deleteMany).toHaveBeenCalled();
  });
});
