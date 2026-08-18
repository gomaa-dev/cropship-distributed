import { AuditEntityType } from '@shared/domain/enums/prisma-enums';

// ─── Types ────────────────────────────────────────────────────────────────────

// critical  → hash-chained records (tamper-evident, irreversible actions)
// security  → actor-attributable events (auth, access, financial)
// activity  → general operational log (lower retention, no tamper requirement)

/**
 * Audit dimensions are orthogonal concerns, not a severity ladder.
 *
 * - critical : irreversible or high-impact state changes; hash-chained for tamper evidence
 * - security : actor-attributable events relevant to access, auth, and financial integrity
 * - activity : general operational feed; lower retention, no tamper requirement
 *
 * An event can belong to multiple dimensions. Each dimension routes to its own
 * processor, queue, and storage backend with independent retry policies.
 */
export type AuditDimension = 'critical' | 'security' | 'activity';

export interface EventAuditClassification {
  dimensions: AuditDimension[];
  /**
   * The entity type this event primarily concerns.
   * Required for critical audits (used in hash chain lookup).
   * If omitted on a critical event, the processor will throw at runtime.
   */
  entityType?: keyof typeof AuditEntityType;
}

// ─── Classification Map ───────────────────────────────────────────────────────
//
// Rules:
//   1. critical always requires entityType — enforced at runtime by the processor
//   2. security without an attributable userId will throw — do not add events here
//      unless your payload guarantees a userId, email, or aggregateId that is a user
//   3. activity is the baseline — do not add events that add no operational value
//   4. Naming convention: PascalCase, no "Event" suffix unless the domain model
//      uses it (legacy events preserved as-is under "Existing" sections)

export const EVENT_AUDIT_CLASSIFICATION: Readonly<Record<string, EventAuditClassification>> = {
  // ── Financial: all three dimensions ────────────────────────────────────────
  // Irreversible, actor-attributable, and operationally significant.
  RefundCompleted: { dimensions: ['critical', 'security', 'activity'], entityType: 'REFUND' },
  RefundInitiated: { dimensions: ['critical', 'security', 'activity'], entityType: 'REFUND' },
  RefundRejected: { dimensions: ['critical', 'security', 'activity'], entityType: 'REFUND' },
  PaymentFailed: { dimensions: ['critical', 'security', 'activity'], entityType: 'PAYMENT' },

  // ── Critical + Activity: irreversible state changes ─────────────────────────
  OrderCancelled: { dimensions: ['critical', 'activity'], entityType: 'ORDER' },
  ProductDeactivated: { dimensions: ['critical', 'activity'], entityType: 'PRODUCT' },
  ProductActivated: { dimensions: ['critical', 'activity'], entityType: 'PRODUCT' },
  SupplierVerified: { dimensions: ['critical', 'activity'], entityType: 'SUPPLIER' },
  PlanDeactivated: { dimensions: ['critical', 'activity'], entityType: 'SUBSCRIPTION_PLAN' },
  PlanActivated: { dimensions: ['critical', 'activity'], entityType: 'SUBSCRIPTION_PLAN' },

  // ── Critical + Activity: user lifecycle (legacy naming preserved) ───────────
  UserDeletedEvent: { dimensions: ['critical', 'activity'], entityType: 'USER' },
  UserRestoredEvent: { dimensions: ['critical', 'activity'], entityType: 'USER' },
  RoleChangedEvent: { dimensions: ['critical', 'activity'], entityType: 'USER' },
  UserActivatedEvent: { dimensions: ['critical', 'activity'], entityType: 'USER' },
  UserDeactivatedEvent: { dimensions: ['critical', 'activity'], entityType: 'USER' },

  // ── Critical + Security + Activity: high-impact auth events ────────────────
  UserPasswordChanged: { dimensions: ['critical', 'security', 'activity'], entityType: 'USER' },
  PasswordResetCompleted: { dimensions: ['critical', 'security', 'activity'], entityType: 'USER' },

  // ── Security + Activity: access and auth events ─────────────────────────────
  // These require an attributable actor in the payload — see extractSecurityActor.
  PaymentAuthorized: { dimensions: ['security', 'activity'] },
  AccountLocked: { dimensions: ['security', 'activity'] },
  UserForceLoggedOutByAdmin: { dimensions: ['security', 'activity'] },
  UserUnlockedByAdmin: { dimensions: ['critical', 'security', 'activity'], entityType: 'USER' },
  LoginFailedEvent: { dimensions: ['security', 'activity'] },

  UserUnlocked: { dimensions: ['critical', 'security', 'activity'], entityType: 'USER' },
  AdminDeactivated: { dimensions: ['critical', 'activity'], entityType: 'ADMIN' },
  AdminReactivated: { dimensions: ['critical', 'activity'], entityType: 'ADMIN' },

  // ── Activity only ───────────────────────────────────────────────────────────
  UserCreated: { dimensions: ['activity'] },
  UserProfileUpdated: { dimensions: ['activity'] },
  UserDeactivated: { dimensions: ['activity'] },
  UserReactivated: { dimensions: ['activity'] },
  PasswordResetRequested: { dimensions: ['activity'] },
  PhoneVerificationRequested: { dimensions: ['activity'] },
  MfaEnabled: { dimensions: ['activity'] },
  EmailVerified: { dimensions: ['activity'] },
  PhoneVerified: { dimensions: ['activity'] },
  SupplierCreated: { dimensions: ['activity'] },
  SupplierUpdated: { dimensions: ['activity'] },
  OrderCreated: { dimensions: ['activity'] },
  OrderConfirmed: { dimensions: ['activity'] },
  OrderProcessing: { dimensions: ['activity'] },
  OrderShipped: { dimensions: ['activity'] },
  OrderDelivered: { dimensions: ['activity'] },
  OrderPaid: { dimensions: ['activity'] },
  RefundRequested: { dimensions: ['activity'] },
  ProductCreated: { dimensions: ['activity'] },
  ProductPriceUpdated: { dimensions: ['activity'] },
  StockAdded: { dimensions: ['activity'] },
  StockRemoved: { dimensions: ['activity'] },
  ProductReviewAdded: { dimensions: ['activity'] },
  ProductReviewRemoved: { dimensions: ['activity'] },
  ProductReviewUpdated: { dimensions: ['activity'] },
  ProductDiscountUpdated: { dimensions: ['critical', 'activity'], entityType: 'PRODUCT' },
  CartConverted: { dimensions: ['activity'] },
  DriverAssigned: { dimensions: ['activity'] },
  DeliveryCompleted: { dimensions: ['activity'] },
  DeliveryFailed: { dimensions: ['activity'] },
  PaymentCaptured: { dimensions: ['activity'] },
  CustomerCreated: { dimensions: ['activity'] },
  CustomerSubscribed: { dimensions: ['activity'] },
  LoyaltyPointsAwarded: { dimensions: ['activity'] },
  AddressAdded: { dimensions: ['activity'] },
  NotificationSent: { dimensions: ['activity'] },
  DriverReleaseCargoNotification: { dimensions: ['activity'] },
  DriverReturnCargoNotification: { dimensions: ['activity'] },
} as const;

// ─── Excluded events (never audited) ─────────────────────────────────────────
// High-frequency cart events and internal audit events add no audit value.
export const AUDIT_EXCLUDED_EVENTS = new Set([
  'CartItemAdded',
  'CartItemRemoved',
  'CartCleared',
  'SecurityAuditCreated',
]);

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getClassification(eventType: string): EventAuditClassification {
  if (AUDIT_EXCLUDED_EVENTS.has(eventType)) {
    throw new Error(`Event "${eventType}" is excluded from auditing.`);
  }
  // Unknown events default to activity-only — never silently drop them
  return EVENT_AUDIT_CLASSIFICATION[eventType] ?? { dimensions: ['activity'] };
}

/**
 * Converts a PascalCase event name to SCREAMING_SNAKE_CASE enum string.
 * Strips trailing "Event" suffix if present.
 *
 * Examples:
 *   UserDeletedEvent  → USER_DELETED
 *   RefundCompleted   → REFUND_COMPLETED
 *   LoginFailedEvent  → LOGIN_FAILED
 */
export function toAuditEventType(eventName: string): string {
  // If already SCREAMING_SNAKE_CASE (contains underscores), return as-is
  if (eventName.includes('_')) {
    return eventName;
  }
  return eventName
    .replace(/Event$/, '')
    .split(/(?=[A-Z])/)
    .join('_')
    .toUpperCase();
}
