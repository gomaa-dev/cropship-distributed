import { faker } from '@shared/testing/utils/faker';

import { DispatchStatus, NotificationPriority } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { NotificationDispatch } from '@modules/notification/domain/models/notification-dispatch.aggregate';
import { NotificationDispatchPersistenceStrategy } from '@modules/notification/infra/mappers/dispatch-persistence.strategy';
import { NotificationDispatchRepository } from '@modules/notification/infra/repos/notification-dispatch.repository';

describe('NotificationDispatchRepository (Integration)', () => {
  let repository: NotificationDispatchRepository;
  let prisma: any;
  let testUser: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new NotificationDispatchPersistenceStrategy();
    repository = new NotificationDispatchRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);

    // Create a user for foreign key constraints
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Notification User',
        role: 'CUSTOMER',
      },
    });
  });

  describe('save', () => {
    it('should create a new notification dispatch', async () => {
      const dispatch = NotificationDispatch.create({
        userId: UserId.fromString(testUser.id),
        eventId: faker.string.uuid(),
        aggregateId: faker.string.uuid(),
        idempotencyKey: faker.string.uuid(),
        correlationId: faker.string.uuid(),
        eventPayload: { test: true },
        priority: NotificationPriority.NORMAL,
        templateId: null,
        hydratedTitle: 'Test Title',
        hydratedBody: 'Test Body',
        scheduledFor: null,
      });

      await repository.save(dispatch);

      const dbDispatch = await prisma.notificationDispatchEntity.findUnique({
        where: { id: dispatch.id.toString() },
      });
      expect(dbDispatch).toBeDefined();
      expect(dbDispatch!.userId).toBe(testUser.id);
      expect(dbDispatch!.status).toBe(DispatchStatus.PENDING);
    });

    it('should update an existing dispatch', async () => {
      const dispatch = NotificationDispatch.create({
        userId: UserId.fromString(testUser.id),
        eventId: faker.string.uuid(),
        aggregateId: faker.string.uuid(),
        idempotencyKey: faker.string.uuid(),
        correlationId: faker.string.uuid(),
        eventPayload: { test: true },
        priority: NotificationPriority.NORMAL,
        templateId: null,
        hydratedTitle: 'Test Title',
        hydratedBody: 'Test Body',
        scheduledFor: null,
      });
      await repository.save(dispatch);

      dispatch.complete();
      await repository.save(dispatch);

      const dbDispatch = await prisma.notificationDispatchEntity.findUnique({
        where: { id: dispatch.id.toString() },
      });
      expect(dbDispatch!.status).toBe(DispatchStatus.COMPLETED);
      expect(dbDispatch!.completedAt).not.toBeNull();
    });
  });

  describe('findById', () => {
    it('should find dispatch by id', async () => {
      const dispatch = NotificationDispatch.create({
        userId: UserId.fromString(testUser.id),
        eventId: faker.string.uuid(),
        aggregateId: faker.string.uuid(),
        idempotencyKey: faker.string.uuid(),
        correlationId: faker.string.uuid(),
        eventPayload: {},
        priority: NotificationPriority.NORMAL,
        templateId: null,
        hydratedTitle: 'Test Title',
        hydratedBody: 'Test Body',
        scheduledFor: null,
      });
      await repository.save(dispatch);

      const found = await repository.findById(dispatch.id);

      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(dispatch.id.toString());
    });
  });

  describe('findByEventId', () => {
    it('should find dispatch by eventId', async () => {
      const eventId = 'unique-event-' + Date.now();
      const dispatch = NotificationDispatch.create({
        userId: UserId.fromString(testUser.id),
        eventId,
        aggregateId: faker.string.uuid(),
        idempotencyKey: 'idem-' + eventId,
        correlationId: 'corr',
        eventPayload: {},
        priority: NotificationPriority.NORMAL,
        templateId: null,
        hydratedTitle: 'Test Title',
        hydratedBody: 'Test Body',
        scheduledFor: null,
      });
      await repository.save(dispatch);

      const found = await repository.findByEventId(eventId);

      expect(found).not.toBeNull();
      expect(found!.eventId).toBe(eventId);
    });
  });
});
