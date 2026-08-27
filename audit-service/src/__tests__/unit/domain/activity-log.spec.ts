import { ActivityLog } from '../../../domain/models/activity-log.aggregate';

describe('ActivityLog Aggregate', () => {
  it('should create a new activity log record with 30-day expiry', () => {
    const audit = ActivityLog.create({
      action: 'CART_CREATED',
      userId: 'user-123',
    });

    expect(audit.id).toBeDefined();
    expect(audit.action).toBe('CART_CREATED');
    
    // Check expiry is ~30 days in the future
    const expectedExpiry = new Date(audit.timestamp);
    expectedExpiry.setDate(expectedExpiry.getDate() + 30);
    expect(audit.expiresAt.getDate()).toBe(expectedExpiry.getDate());
  });
});
