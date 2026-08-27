import { CriticalAudit } from '../../../modules/audit/internal/domain/models/critical-audit.aggregate';
import { faker } from '../utils/faker';

export const createTestCriticalAudit = (
  overrides: Partial<{
    eventType: string;
    entityType: string;
    entityId: string;
    performedBy: string;
    previousHash: string;
  }> = {},
): CriticalAudit => {
  return CriticalAudit.create({
    eventType: overrides.eventType ?? 'ROLE_CHANGED',
    entityType: overrides.entityType ?? 'USER',
    entityId: overrides.entityId ?? faker.string.uuid(),
    performedBy: overrides.performedBy ?? faker.string.uuid(),
    previousHash: overrides.previousHash ?? 'genesis-hash',
    reason: faker.lorem.sentence(),
    correlationId: faker.string.uuid(),
  });
};
