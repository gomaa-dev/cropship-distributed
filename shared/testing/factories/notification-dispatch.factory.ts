import { NotificationDispatch } from '../../../modules/notification/internal/domain/models/notification-dispatch.aggregate';
import { UserId } from '../../domain/value-object/user-id.vo';
import { TemplateId } from '../../../modules/notification/internal/domain/models/value-objects/template-id.vo';
import { NotificationPriority } from '../../domain/enums/prisma-enums';
import { faker } from '../utils/faker';

export const createTestNotificationDispatch = (
  overrides: Partial<{
    userId: string;
    templateId: string;
    eventId: string;
    aggregateId: string;
    idempotencyKey: string;
    priority: NotificationPriority;
  }> = {},
): NotificationDispatch => {
  const userId = overrides.userId 
    ? UserId.fromString(overrides.userId) 
    : UserId.fromString(faker.string.uuid());

  return NotificationDispatch.create({
    templateId: overrides.templateId ? TemplateId.fromString(overrides.templateId) : TemplateId.create(),
    userId,
    eventId: overrides.eventId ?? faker.string.uuid(),
    aggregateId: overrides.aggregateId ?? faker.string.uuid(),
    idempotencyKey: overrides.idempotencyKey ?? faker.string.uuid(),
    correlationId: faker.string.uuid(),
    eventPayload: { test: true },
    hydratedTitle: faker.lorem.sentence(),
    hydratedBody: faker.lorem.paragraph(),
    priority: overrides.priority ?? NotificationPriority.NORMAL,
    scheduledFor: null,
  });
};
