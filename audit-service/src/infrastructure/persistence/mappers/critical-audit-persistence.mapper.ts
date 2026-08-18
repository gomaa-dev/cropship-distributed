import { AuditEntityType, CriticalAuditEventType } from '@prisma/client';
import { CriticalAuditSchema } from 'generated/zod';
import z from 'zod';

import { CriticalAudit, EncryptedPayload } from '../../../domain/aggregates/critical-audit.aggregate';
import { AuditId } from '../../../domain/value-objects/audit-id.vo';
import { HashChain } from '../../../domain/value-objects/hash-chain.vo';

export interface CriticalAuditPersistenceProps {
  id: string;
  eventType: CriticalAuditEventType;
  entityType: AuditEntityType;
  entityId: string;
  performedBy: string | null;
  timestamp: Date;
  reason: string | null;
  correlationId: string | null;
  sessionId: string | null;
  previousHash: string | null;
  currentHash: string | null;
  encryptedPii: EncryptedPayload | null;
  piiKeyId: string | null;
  version: number;
}

const EncryptedPayloadSchema = z
  .object({
    algorithm: z.literal('aes-256-gcm'),
    ciphertext: z.string(),
    iv: z.string(),
    authTag: z.string(),
  })
  .nullable();

export class CriticalAuditPersistenceMapper {
  static toDomain(raw: unknown): CriticalAudit {
    const validated = CriticalAuditSchema.parse(raw);
    const encryptedPii = EncryptedPayloadSchema.parse(validated.encryptedPii);
    return CriticalAudit.rehydrate({
      id: AuditId.fromString(validated.id),
      eventType: validated.eventType as CriticalAuditEventType,
      entityType: validated.entityType as AuditEntityType,
      entityId: validated.entityId,
      performedBy: validated.performedBy ?? null,
      timestamp: validated.timestamp,
      reason: validated.reason ?? null,
      correlationId: validated.correlationId ?? null,
      sessionId: validated.sessionId ?? null,
      hashChain: new HashChain(
        validated.previousHash ?? '0'.repeat(64),
        validated.currentHash ?? '0'.repeat(64),
      ),
      encryptedPii: encryptedPii,
      piiKeyId: validated.piiKeyId ?? null,
      version: validated.version ?? 1,
    });
  }

  static toPersistence(domain: CriticalAudit): CriticalAuditPersistenceProps {
    return {
      id: domain.id.toString(),
      eventType: domain.eventType as CriticalAuditEventType,
      entityType: domain.entityType as AuditEntityType,
      entityId: domain.entityId,
      performedBy: domain.performedBy,
      timestamp: domain.timestamp,
      reason: domain.reason,
      correlationId: domain.correlationId,
      sessionId: domain.sessionId,
      previousHash: domain.hashChain.previousHash,
      currentHash: domain.hashChain.currentHash,
      encryptedPii: domain.encryptedPii,
      piiKeyId: domain.piiKeyId,
      version: domain.version,
    };
  }
}

