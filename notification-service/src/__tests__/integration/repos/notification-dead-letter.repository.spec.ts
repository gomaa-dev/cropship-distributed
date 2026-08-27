import { faker } from '@shared/testing/utils/faker';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { NotificationDeadLetterRepository } from '@modules/notification/infra/repos/notification-dead-letter.repository';
import { NotificationChannel } from '@shared/domain/enums';

describe('NotificationDeadLetterRepository (Integration)', () => {
  let repository: NotificationDeadLetterRepository;
  let prisma: any;
  let testUser: any;
  let testDispatch: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    repository = new NotificationDeadLetterRepository(prisma);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);

    // Create a user for foreign key constraints
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'DLQ User',
        role: 'CUSTOMER',
      },
    });

    // Create a dispatch for foreign key constraints
    testDispatch = await prisma.notificationDispatchEntity.create({
      data: {
        id: faker.string.uuid(),
        userId: testUser.id,
        eventId: faker.string.uuid(),
        aggregateId: faker.string.uuid(),
        idempotencyKey: faker.string.uuid(),
        correlationId: faker.string.uuid(),
        eventPayload: { test: true },
        status: 'FAILED',
        priority: 'NORMAL',
      },
    });
  });

  describe('create', () => {
    it('should create a new dead letter record', async () => {
      const data = {
        dispatchId: testDispatch.id,
        eventId: testDispatch.eventId,
        userId: testUser.id,
        channel: NotificationChannel.EMAIL,
        correlationId: testDispatch.correlationId,
        jobData: { to: 'test@example.com' },
        failureReason: 'Connection timeout',
        attemptsMade: 3,
      };

      await repository.create(data);

      const records = await prisma.notificationDeadLetterEntity.findMany({
        where: { dispatchId: testDispatch.id, channel: NotificationChannel.EMAIL },
      });

      expect(records).toHaveLength(1);
      expect(records[0]).toMatchObject({
        dispatchId: data.dispatchId,
        channel: NotificationChannel.EMAIL,
        failureReason: data.failureReason,
        attemptsMade: 3,
      });
    });

    it('should be idempotent (upsert) when creating with same dispatchId and channel', async () => {
      const data = {
        dispatchId: testDispatch.id,
        eventId: testDispatch.eventId,
        userId: testUser.id,
        channel: NotificationChannel.SMS,
        correlationId: testDispatch.correlationId,
        jobData: { to: '+1234567890' },
        failureReason: 'Provider down',
        attemptsMade: 3,
      };

      await repository.create(data);
      await repository.create(data); // Second call should not fail

      const records = await prisma.notificationDeadLetterEntity.findMany({
        where: { dispatchId: testDispatch.id, channel: NotificationChannel.SMS },
      });

      expect(records).toHaveLength(1);
    });
  });

  describe('resolve', () => {
    it('should mark a dead letter record as resolved', async () => {
      const data = {
        dispatchId: testDispatch.id,
        eventId: testDispatch.eventId,
        userId: testUser.id,
        channel: NotificationChannel.PUSH,
        correlationId: testDispatch.correlationId,
        jobData: { to: 'token123' },
        failureReason: 'Invalid token',
        attemptsMade: 3,
      };

      await repository.create(data);
      const record = await prisma.notificationDeadLetterEntity.findFirst({
        where: { dispatchId: testDispatch.id, channel: NotificationChannel.PUSH },
      });

      const resolvedBy = faker.string.uuid();
      const resolutionNote = 'Fixed token manually';

      await repository.resolve(record!.id, resolvedBy, resolutionNote);

      const updated = await prisma.notificationDeadLetterEntity.findUnique({
        where: { id: record!.id },
      });

      expect(updated!.resolvedAt).not.toBeNull();
      expect(updated!.resolvedBy).toBe(resolvedBy);
      expect(updated!.resolutionNote).toBe(resolutionNote);
    });
  });

  describe('findMany', () => {
    it('should filter records by userId', async () => {
      await repository.create({
        dispatchId: testDispatch.id,
        eventId: testDispatch.eventId,
        userId: testUser.id,
        channel: NotificationChannel.EMAIL,
        correlationId: 'corr1',
        jobData: {},
        failureReason: 'fail',
        attemptsMade: 1,
      });

      const results = await repository.findMany({ userId: testUser.id });
      expect(results.length).toBeGreaterThanOrEqual(1);
      expect(results.every((r) => r.userId === testUser.id)).toBe(true);
    });

    it('should filter records by resolved status', async () => {
      await repository.create({
        dispatchId: testDispatch.id,
        eventId: testDispatch.eventId,
        userId: testUser.id,
        channel: NotificationChannel.WHATSAPP,
        correlationId: 'corr2',
        jobData: {},
        failureReason: 'fail',
        attemptsMade: 1,
      });

      const all = await repository.findMany({});
      const whatsappRecord = all.find((r) => r.channel === NotificationChannel.WHATSAPP)!;

      await repository.resolve(whatsappRecord.id, 'admin1', 'fixed');

      const resolvedOnly = await repository.findMany({ resolved: true });
      expect(resolvedOnly.some((r) => r.id === whatsappRecord.id)).toBe(true);

      const unresolvedOnly = await repository.findMany({ resolved: false });
      expect(unresolvedOnly.some((r) => r.id === whatsappRecord.id)).toBe(false);
    });
  });
});
