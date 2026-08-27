import { faker } from '@shared/testing/utils/faker';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { AuditDeadLetterRepository } from '@modules/audit/infra/repos/audit-dead-letter.repository';

describe('AuditDeadLetterRepository (Integration)', () => {
  let repository: AuditDeadLetterRepository;
  let prisma: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    repository = new AuditDeadLetterRepository(prisma);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);
  });

  describe('create', () => {
    it('should create a new audit dead letter record', async () => {
      const data = {
        eventId: faker.string.uuid(),
        eventType: 'USER_DELETED',
        auditDimension: 'critical' as const,
        correlationId: faker.string.uuid(),
        jobData: { payload: { aggregateId: 'user-1' }, metadata: { eventId: 'evt-1' } },
        failureReason: 'Hash chain broken',
        attemptsMade: 3,
      };

      await repository.create(data);

      const records = await prisma.auditDeadLetterEntity.findMany({
        where: { eventId: data.eventId, auditDimension: 'critical' },
      });

      expect(records).toHaveLength(1);
      expect(records[0]).toMatchObject({
        eventId: data.eventId,
        auditDimension: 'critical',
        failureReason: 'Hash chain broken',
      });
    });

    it('should be idempotent when creating with same eventId and auditDimension', async () => {
      const data = {
        eventId: 'same-evt',
        eventType: 'LOGIN_FAILED',
        auditDimension: 'security' as const,
        correlationId: 'corr',
        jobData: {},
        failureReason: 'DB error',
        attemptsMade: 3,
      };

      await repository.create(data);
      await repository.create(data);

      const records = await prisma.auditDeadLetterEntity.findMany({
        where: { eventId: 'same-evt', auditDimension: 'security' },
      });

      expect(records).toHaveLength(1);
    });
  });

  describe('resolve', () => {
    it('should mark an audit dead letter record as resolved', async () => {
      const eventId = faker.string.uuid();
      await repository.create({
        eventId,
        eventType: 'TEST',
        auditDimension: 'activity',
        correlationId: null,
        jobData: {},
        failureReason: 'fail',
        attemptsMade: 1,
      });

      const record = await prisma.auditDeadLetterEntity.findFirst({
        where: { eventId, auditDimension: 'activity' },
      });

      await repository.resolve(record!.id, 'admin-1', 'Re-processed manually');

      const updated = await prisma.auditDeadLetterEntity.findUnique({
        where: { id: record!.id },
      });

      expect(updated!.resolvedAt).not.toBeNull();
      expect(updated!.resolvedBy).toBe('admin-1');
    });
  });

  describe('findMany', () => {
    it('should filter by auditDimension', async () => {
      await repository.create({
        eventId: 'evt-1',
        eventType: 'T1',
        auditDimension: 'critical',
        correlationId: null,
        jobData: {},
        failureReason: 'f',
        attemptsMade: 1,
      });
      await repository.create({
        eventId: 'evt-2',
        eventType: 'T2',
        auditDimension: 'security',
        correlationId: null,
        jobData: {},
        failureReason: 'f',
        attemptsMade: 1,
      });

      const criticalOnly = await repository.findMany({ auditDimension: 'critical' });
      expect(criticalOnly.every((r) => r.auditDimension === 'critical')).toBe(true);
      expect(criticalOnly.some((r) => r.eventId === 'evt-1')).toBe(true);
    });
  });
});
