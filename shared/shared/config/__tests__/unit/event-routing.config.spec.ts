import { DOMAIN_EVENT_QUEUES, getQueuesForEvent } from '../../event-routing.config';

describe('EventRoutingConfig', () => {
  const EXCLUDED_EVENTS = ['CartItemAdded', 'CartItemRemoved', 'CartCleared', 'SecurityAuditCreated'];

  it('should include at least one audit queue for all non-excluded events', () => {
    const eventNames = Object.keys(DOMAIN_EVENT_QUEUES);
    const auditQueues = ['audit-activity-events', 'audit-security-events', 'audit-critical-events'];

    eventNames.forEach((eventName) => {
      if (!EXCLUDED_EVENTS.includes(eventName)) {
        const queues = getQueuesForEvent(eventName);
        const hasAuditQueue = queues.some(q => auditQueues.includes(q));
        expect(hasAuditQueue).toBe(true);
      }
    });
  });

  it('should NOT include audit queues for excluded events', () => {
    const auditQueues = ['audit-activity-events', 'audit-security-events', 'audit-critical-events'];
    EXCLUDED_EVENTS.forEach((eventName) => {
      const queues = getQueuesForEvent(eventName);
      const hasAuditQueue = queues.some((q) => auditQueues.includes(q));
      expect(hasAuditQueue).toBe(false);

      if (eventName.startsWith('Cart')) {
        expect(queues).toContain('cart-domain-events');
      } else if (eventName === 'SecurityAuditCreated') {
        expect(queues).toContain('auth-domain-events');
      }
    });
  });

  it('should include audit queues for CartConverted', () => {
    const queues = getQueuesForEvent('CartConverted');
    expect(queues).toContain('audit-activity-events');
    expect(queues).toContain('cart-domain-events');
  });

  it('should preserve original queues alongside audit', () => {
    // Test a few representative events
    expect(getQueuesForEvent('UserCreated')).toContain('user-domain-events');
    expect(getQueuesForEvent('UserCreated')).toContain('notification-events');
    expect(getQueuesForEvent('UserCreated')).toContain('audit-activity-events');

    expect(getQueuesForEvent('OrderCreated')).toContain('order-domain-events');
    expect(getQueuesForEvent('OrderCreated')).toContain('notification-events');
    expect(getQueuesForEvent('OrderCreated')).toContain('audit-activity-events');

    expect(getQueuesForEvent('ProductCreated')).toContain('product-domain-events');
    expect(getQueuesForEvent('ProductCreated')).toContain('audit-activity-events');
  });
});
