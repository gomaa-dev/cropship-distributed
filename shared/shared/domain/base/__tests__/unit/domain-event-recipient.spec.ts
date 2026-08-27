import { DomainEvent } from '../../domain-event.base';
import { DriverReleaseCargoNotificationEvent } from '../../../../../modules/order/internal/domain/events/driver-release-cargo-notification.event';
import { DriverReturnCargoNotificationEvent } from '../../../../../modules/order/internal/domain/events/driver-return-cargo-notification.event';

class TestSelfActionEvent extends DomainEvent<{ data: string }> {
  readonly eventName = 'TestSelfAction';
}

class TestDelegatedEvent extends DomainEvent<{ targetId: string; data: string }> {
  readonly eventName = 'TestDelegatedAction';

  constructor(aggregateId: string, payload: { targetId: string; data: string }, options?: any) {
    super(aggregateId, payload, options);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('TestDelegatedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}

describe('DomainEvent.getRecipientId() Contract', () => {
  it('should return actor userId from options/CLS for self-action events', () => {
    const event = new TestSelfActionEvent('agg-123', { data: 'test' }, { userId: 'user-actor-456' });
    expect(event.getRecipientId()).toBe('user-actor-456');
  });

  it('should throw an error for self-action events if actor userId is missing', () => {
    const event = new TestSelfActionEvent('agg-123', { data: 'test' }, { userId: '' });
    expect(() => event.getRecipientId()).toThrow('TestSelfAction: no recipient resolvable');
  });

  it('should return target recipient targetId from payload for delegated events', () => {
    const event = new TestDelegatedEvent(
      'agg-123',
      { targetId: 'target-user-789', data: 'test' },
      { userId: 'admin-actor-100' },
    );
    expect(event.getRecipientId()).toBe('target-user-789');
  });

  it('should return driver IAM userId (targetId) specifically for DriverReleaseCargoNotificationEvent and DriverReturnCargoNotificationEvent', () => {
    const releaseEvent = new DriverReleaseCargoNotificationEvent('order-1', {
      orderId: 'order-1',
      orderNumber: 'ORD-100',
      driverId: 'driver-uuid-555',
      driverPhone: '+1234567890',
      targetId: 'driver-iam-user-555',
    });
    expect(releaseEvent.getRecipientId()).toBe('driver-iam-user-555');

    const returnEvent = new DriverReturnCargoNotificationEvent('order-1', {
      orderId: 'order-1',
      orderNumber: 'ORD-100',
      driverId: 'driver-uuid-777',
      driverPhone: '+1234567890',
      targetId: 'driver-iam-user-777',
    });
    expect(returnEvent.getRecipientId()).toBe('driver-iam-user-777');
  });

  it('should keep actor userId and target recipientId independent on delegated events', () => {
    const event = new TestDelegatedEvent(
      'agg-123',
      { targetId: 'recipient-user-999', data: 'test' },
      { userId: 'actor-admin-111' },
    );
    expect(event.userId).toBe('actor-admin-111');
    expect(event.getRecipientId()).toBe('recipient-user-999');
    expect(event.userId).not.toBe(event.getRecipientId());
  });

  it('should throw a constructor error mentioning targetId when a delegated event is created without a targetId', () => {
    expect(() => {
      new TestDelegatedEvent('agg-123', { targetId: '', data: 'test' });
    }).toThrow('TestDelegatedEvent: targetId is required in payload');
  });

  it('should return false for isNotificationEvent on non-notification events like CartItemAdded', () => {
    const { isNotificationEvent } = require('../../../../../shared/config/event-routing.config');
    expect(isNotificationEvent('CartItemAdded')).toBe(false);
    expect(isNotificationEvent('OrderShipped')).toBe(true);
    expect(isNotificationEvent('OrderCreated')).toBe(true);
  });
});
