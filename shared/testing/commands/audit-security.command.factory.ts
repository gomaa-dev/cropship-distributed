import { faker } from '@faker-js/faker';

export interface AuditSecurityFactoryOverrides {
  eventType?: string;
  userId?: string;
  ipAddress?: string;
  userAgent?: string;
  sessionId?: string;
  deviceFingerprint?: string;
  correlationId?: string;
  metadata?: any;
}

export const createTestAuditSecurityCommand = (overrides: AuditSecurityFactoryOverrides = {}) => {
  return {
    eventType: overrides.eventType ?? 'LOGIN_FAILED',
    userId: overrides.userId ?? faker.string.uuid(),
    ipAddress: overrides.ipAddress ?? faker.internet.ip(),
    sessionId: overrides.sessionId ?? faker.string.uuid(),
    deviceFingerprint: overrides.deviceFingerprint ?? faker.string.alphanumeric(32),
    correlationId: overrides.correlationId ?? faker.string.uuid(),
    metadata: overrides.metadata ?? {},
  };
};
