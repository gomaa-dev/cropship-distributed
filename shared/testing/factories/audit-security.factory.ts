import { faker } from '@faker-js/faker';
import { SecurityAudit } from 'src/modules/audit/internal/domain/models/security-audit.aggregate';
import { IpAddress } from 'src/modules/audit/internal/domain/value-objects/ip-address.vo';

import {
  AuditSecurityFactoryOverrides,
  createTestAuditSecurityCommand,
} from '../commands/audit-security.command.factory';

export const createTestSecurityAudit = (
  overrides: AuditSecurityFactoryOverrides = {},
): SecurityAudit => {
  const command = createTestAuditSecurityCommand(overrides);

  return SecurityAudit.create({
    eventType: command.eventType,
    userId: command.userId,
    ipAddress: IpAddress.create(command.ipAddress),
    userAgent: overrides.userAgent ?? faker.internet.userAgent(),
    sessionId: command.sessionId,
    deviceFingerprint: command.deviceFingerprint,
    correlationId: command.correlationId,
    metadata: command.metadata,
  });
};
