import { DomainJobData } from '@shared/infra/events/domain-job-data.interface';

// ─── Payload shape for audit processors ─────────────────────────────────────────
// Audit-specific context populated by event handlers, not the envelope.

export interface AuditPayload {
  sessionId?: string;
  ipAddress?: string;
  deviceFingerprint?: string;
  userAgent?: string;
  userId?: string;
  email?: string;
  reason?: string;
  [key: string]: unknown;
}

// ─── Strongly-typed queue contract ───────────────────────────────────────────
// Type alias using the generic — cleaner than extending and overriding payload.

export type AuditJobData = DomainJobData<AuditPayload>;

// ─── Entity ID extraction ─────────────────────────────────────────────────────

/**
 * Extracts the entity ID from job data in a strict, predictable order.
 * Uses envelope's aggregateId first (always present), then payload.userId   as fallback.
 * Throws if none is found — silent fallbacks corrupt audit records.
 */
export function extractEntityId(jobData: AuditJobData, eventName: string): string {
  // aggregateId is on the envelope, not in payload
  const id = jobData.aggregateId ?? jobData.payload.userId;
  if (!id) {
    throw new Error(
      `[AuditProcessor] Missing entityId for event "${eventName}". ` +
        `Envelope must have aggregateId or payload must contain userId.`,
    );
  }
  return id;
}

export type ActorIdentifier = { type: 'userId'; value: string } | { type: 'email'; value: string };

/**
 * Extracts the actor identifier from job data.
 * Returns a discriminated union to prevent downstream code from treating
 * an email as a userId (which would break UUID expectations).
 * Throws if no identifier is available.
 */
export function extractSecurityActor(jobData: AuditJobData): ActorIdentifier {
  const { userId, payload, eventName } = jobData;

  // Prefer envelope userId, then payload userId, then payload.adminId/actorId — all are UUIDs
  const uuid =
    userId ?? payload.userId ?? (payload.adminId as string) ?? (payload.actorId as string) ?? (payload.targetId as string);
  if (uuid) {
    return { type: 'userId', value: uuid };
  }

  // Email is a last resort — downstream must handle explicitly
  if (payload.email) {
    return { type: 'email', value: payload.email };
  }

  throw new Error(
    `[SecurityAuditProcessor] Cannot record security event "${eventName}" ` +
      `without an attributable userId or email. Refusing to attribute to "system".`,
  );
}

