import { ActivityLog } from '../../../modules/audit/internal/domain/models/activity-log.aggregate';
import { faker } from '../utils/faker';

export const createTestActivityLog = (
  overrides: Partial<{
    action: string;
    userId: string;
    correlationId: string;
  }> = {},
): ActivityLog => {
  return ActivityLog.create({
    action: overrides.action ?? 'USER_LOGIN',
    userId: overrides.userId ?? faker.string.uuid(),
    correlationId: overrides.correlationId ?? faker.string.uuid(),
    sessionId: faker.string.uuid(),
  });
};
