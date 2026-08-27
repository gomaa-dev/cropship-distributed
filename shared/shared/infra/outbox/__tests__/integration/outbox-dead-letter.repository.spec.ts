import { faker } from '@shared/testing/utils/faker';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { OutboxDeadLetterRepository } from '../../outbox-dead-letter.repository';

describe('OutboxDeadLetterRepository (Integration)', () => {
  let repository: OutboxDeadLetterRepository;
  let prisma: any;
  let testOutbox: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    repository = new OutboxDeadLetterRepository(prisma);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);

    // Create an outbox entry for foreign key constraints
    testOutbox = await prisma.outboxEntity.create({
      data: {
        id: faker.string.uuid(),
        aggregateId: faker.string.uuid(),
        aggregateType: 'customerEntity',
        type: 'UserRegistered',
        payload: { email: faker.internet.email() },
        status: 'DEAD_LETTER',
      },
    });
  });

  describe('create', () => {
    it('should create a new outbox dead letter record', async () => {
      const data = {
        outboxId: testOutbox.id,
        aggregateId: testOutbox.aggregateId,
        aggregateType: testOutbox.aggregateType,
        eventType: testOutbox.type,
        correlationId: faker.string.uuid(),
        payload: testOutbox.payload,
        failureReason: 'Broker unreachable',
        attemptsMade: 3,
      };

      await repository.create(data);

      const records = await prisma.outboxDeadLetterEntity.findMany({
        where: { outboxId: testOutbox.id },
      });

      expect(records).toHaveLength(1);
      expect(records[0]).toMatchObject({
        outboxId: testOutbox.id,
        failureReason: 'Broker unreachable',
      });
    });

    it('should be idempotent when creating with same outboxId', async () => {
      const data = {
        outboxId: testOutbox.id,
        aggregateId: testOutbox.aggregateId,
        aggregateType: testOutbox.aggregateType,
        eventType: testOutbox.type,
        correlationId: null,
        payload: {},
        failureReason: 'fail',
        attemptsMade: 3,
      };

      await repository.create(data);
      await repository.create(data);

      const records = await prisma.outboxDeadLetterEntity.findMany({
        where: { outboxId: testOutbox.id },
      });

      expect(records).toHaveLength(1);
    });
  });

  describe('resolve', () => {
    it('should mark an outbox dead letter record as resolved', async () => {
      await repository.create({
        outboxId: testOutbox.id,
        aggregateId: testOutbox.aggregateId,
        aggregateType: testOutbox.aggregateType,
        eventType: testOutbox.type,
        correlationId: null,
        payload: {},
        failureReason: 'fail',
        attemptsMade: 1,
      });

      const record = await prisma.outboxDeadLetterEntity.findFirst({
        where: { outboxId: testOutbox.id },
      });

      await repository.resolve(record!.id, 'admin-1', 'Re-published manually');

      const updated = await prisma.outboxDeadLetterEntity.findUnique({
        where: { id: record!.id },
      });

      expect(updated!.resolvedAt).not.toBeNull();
      expect(updated!.resolvedBy).toBe('admin-1');
    });
  });

  describe('findMany', () => {
    it('should filter by aggregateType', async () => {
      await repository.create({
        outboxId: testOutbox.id,
        aggregateId: testOutbox.aggregateId,
        aggregateType: 'customerEntity',
        eventType: 'T1',
        correlationId: null,
        payload: {},
        failureReason: 'f',
        attemptsMade: 1,
      });

      const customerOnly = await repository.findMany({ aggregateType: 'customerEntity' });
      expect(customerOnly.every((r: any) => r.aggregateType === 'customerEntity')).toBe(true);
    });
  });
});
