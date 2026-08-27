import { TemplateId } from '@modules/notification/domain/models/value-objects/template-id.vo';

import { DispatchStatus, NotificationPriority } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { NotificationDispatch } from '@modules/notification/domain/models/notification-dispatch.aggregate';
import { DispatchId } from '@modules/notification/domain/models/value-objects/dispatch-id.vo';
import { NotificationDispatchPersistenceMapper } from '@modules/notification/infra/mappers/dispatch-persistence.mapper';

describe('NotificationDispatchPersistenceMapper (Integration)', () => {
  describe('toPersistence', () => {
    it('should map domain aggregate to persistence model', () => {
      const dispatch = NotificationDispatch.create({
        userId: UserId.create(),
        eventId: 'event-123',
        aggregateId: 'agg-123',
        idempotencyKey: 'idem-123',
        correlationId: 'corr-123',
        eventPayload: { key: 'value' },
        priority: NotificationPriority.NORMAL,
        templateId: TemplateId.create(),
        hydratedTitle: 'Hello',
        hydratedBody: 'World',
        scheduledFor: null,
      });

      const persistence = NotificationDispatchPersistenceMapper.toPersistence(dispatch);

      expect(persistence.id).toBe(dispatch.id.toString());
      expect(persistence.userId).toBe(dispatch.userId.toString());
      expect(persistence.eventId).toBe('event-123');
      expect(persistence.status).toBe(DispatchStatus.PENDING);
    });
  });

  describe('toDomain', () => {
    it('should map persistence model to domain aggregate', () => {
      const now = new Date();
      const raw = {
        id: DispatchId.create().toString(),
        templateId: TemplateId.create().toString(),
        userId: UserId.create().toString(),
        eventId: 'event-123',
        aggregateId: 'agg-123',
        idempotencyKey: 'idem-123',
        correlationId: 'corr-123',
        eventPayload: { key: 'value' },
        hydratedTitle: 'Hello',
        hydratedBody: 'World',
        status: 'PENDING',
        priority: 'NORMAL',
        scheduledFor: null,
        createdAt: now,
        completedAt: null,
        version: 1,
      };

      const domain = NotificationDispatchPersistenceMapper.toDomain(raw);

      expect(domain.id.toString()).toBe(raw.id);
      expect(domain.userId.toString()).toBe(raw.userId);
      expect(domain.status).toBe(DispatchStatus.PENDING);
    });
  });
});
