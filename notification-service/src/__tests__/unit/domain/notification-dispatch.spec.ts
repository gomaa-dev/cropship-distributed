import { DispatchStatus, NotificationPriority } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { NotificationDispatch } from '../../../domain/models/notification-dispatch.aggregate';
import { TemplateId } from '../../../domain/models/value-objects/template-id.vo';

describe('NotificationDispatch Entity', () => {
  const userId = UserId.create();
  const templateId = TemplateId.create();

  const createCommand = {
    templateId,
    userId,
    eventId: 'event-123',
    aggregateId: 'agg-123',
    idempotencyKey: 'idem-123',
    correlationId: 'corr-456',
    eventPayload: { name: 'John' },
    hydratedTitle: 'Welcome John!',
    hydratedBody: 'Body text',
    priority: NotificationPriority.NORMAL,
    scheduledFor: null,
  };

  it('should create a dispatch in PENDING status', () => {
    const dispatch = NotificationDispatch.create(createCommand);

    expect(dispatch.id).toBeDefined();
    expect(dispatch.status).toBe(DispatchStatus.PENDING);
    expect(dispatch.createdAt).toBeInstanceOf(Date);
  });

  it('should transition to PROCESSING', () => {
    const dispatch = NotificationDispatch.create(createCommand);
    dispatch.processing();
    expect(dispatch.status).toBe(DispatchStatus.PROCESSING);
  });

  it('should transition to COMPLETED', () => {
    const dispatch = NotificationDispatch.create(createCommand);
    dispatch.processing();
    dispatch.complete();
    expect(dispatch.status).toBe(DispatchStatus.COMPLETED);
    expect(dispatch.completedAt).toBeInstanceOf(Date);
  });

  it('should transition to FAILED', () => {
    const dispatch = NotificationDispatch.create(createCommand);
    dispatch.fail();
    expect(dispatch.status).toBe(DispatchStatus.FAILED);
  });

  it('should throw when transitioning from invalid status', () => {
    const dispatch = NotificationDispatch.create(createCommand);
    dispatch.fail();
    expect(() => dispatch.processing()).toThrow(/Cannot start processing/);
  });

  it('should throw when completing a failed dispatch', () => {
    const dispatch = NotificationDispatch.create(createCommand);
    dispatch.fail();
    expect(() => dispatch.complete()).toThrow('Cannot complete a failed dispatch');
  });

  it('should throw when failing a completed dispatch', () => {
    const dispatch = NotificationDispatch.create(createCommand);
    dispatch.processing();
    dispatch.complete();
    expect(() => dispatch.fail()).toThrow('Cannot fail a completed dispatch');
  });
});
