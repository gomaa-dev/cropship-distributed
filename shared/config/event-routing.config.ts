// src/config/event-routing.config.ts

// ─── Queue Name Constants ─────────────────────────────────────────────────────
// These are the ONLY place queue name strings are defined.
// Every processor, module, and publisher imports from here.

export const DOMAIN_QUEUES = {
  USER: 'user-domain-events',
  AUTH: 'auth-domain-events',
  SUPPLIER: 'supplier-domain-events',
  ORDER: 'order-domain-events',
  PRODUCT: 'product-domain-events',
  CART: 'cart-domain-events',
  LOGISTICS: 'logistics-domain-events',
  PAYMENT: 'payment-domain-events',
  REFUND: 'refund-domain-events',
  CUSTOMER: 'customer-domain-events',
  SUBSCRIPTION_PLAN: 'subscription-plan-domain-events',
  NOTIFICATION: 'notification-domain-events',
} as const;

export const COMMAND_QUEUES = {
  NOTIFICATION_DISPATCH: 'notification-dispatch',
  NOTIFICATION_EVENTS: 'notification-events',
  ADMIN_TO_USER: 'admin-to-user-actions',
} as const;

export const SYSTEM_QUEUES = {
  DEFAULT: 'default-domain-events',
  AUDIT_CRITICAL: 'audit-critical-events',
  AUDIT_SECURITY: 'audit-security-events',
  AUDIT_ACTIVITY: 'audit-activity-events',
  SEARCH_ANALYTICS: 'search-analytics',
  AUDIT_VERIFICATION: 'audit-verification',
  ADMIN_REFUND_RETRY: 'admin-refund-retry',
  ORDER_EXPIRY: 'order-expiry',
  ANOMALY_DETECTION: 'security-anomaly-detection',
} as const;

// ─── Audit queue aliases (used in processor decorators) ───────────────────────
export const CRITICAL_AUDIT_QUEUE = SYSTEM_QUEUES.AUDIT_CRITICAL;
export const SECURITY_AUDIT_QUEUE = SYSTEM_QUEUES.AUDIT_SECURITY;
export const ACTIVITY_AUDIT_QUEUE = SYSTEM_QUEUES.AUDIT_ACTIVITY;
export const ANOMALY_DETECTION_QUEUE = SYSTEM_QUEUES.ANOMALY_DETECTION;

// ─── Event-to-Queues Routing Map (Fan-Out Pattern) ───────────────────────────
// Single source of truth for event routing across bounded contexts.
//
// Keys match event.eventName (PascalCase, no "Event" suffix).
// Values reference queue name constants — never inline strings.

export const DOMAIN_EVENT_QUEUES = {
  // ── User Domain ─────────────────────────────────────────────────────────────
  UserCreated: [
    DOMAIN_QUEUES.USER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  UserProfileUpdated: [DOMAIN_QUEUES.USER, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  UserDeactivated: [DOMAIN_QUEUES.USER, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  UserReactivated: [DOMAIN_QUEUES.USER, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  UserForceLoggedOutByAdmin: [
    DOMAIN_QUEUES.AUTH,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  UserUnlockedByAdmin: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Auth Domain ─────────────────────────────────────────────────────────────
  UserPasswordChanged: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PasswordResetCompleted: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PasswordResetRequested: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PhoneVerificationRequested: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  AccountLocked: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  UserUnlocked: [
    DOMAIN_QUEUES.AUTH,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  MfaEnabled: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  EmailVerified: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PhoneVerified: [
    DOMAIN_QUEUES.AUTH,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  LoginFailedEvent: [
    DOMAIN_QUEUES.AUTH,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
    SYSTEM_QUEUES.ANOMALY_DETECTION,
  ],

  // ── Supplier Domain ──────────────────────────────────────────────────────────
  SupplierCreated: [DOMAIN_QUEUES.SUPPLIER, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  SupplierUpdated: [DOMAIN_QUEUES.SUPPLIER, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  SupplierVerified: [
    DOMAIN_QUEUES.SUPPLIER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Order Domain ─────────────────────────────────────────────────────────────
  OrderCreated: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderConfirmed: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderConfirmedByAdmin: [
    DOMAIN_QUEUES.ORDER,
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderProcessing: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderCancelled: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderShipped: [
    DOMAIN_QUEUES.ORDER,
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderDelivered: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderPaid: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderPaymentLinkGenerated: [
    DOMAIN_QUEUES.ORDER,
    // COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  OrderPaymentLinkExpired: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PaymentWindowExpired: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DepositPaid: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DeliveryPaymentForfeited: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RefundRequested: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RefundApproved: [
    DOMAIN_QUEUES.PAYMENT,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RefundRejected: [
    DOMAIN_QUEUES.REFUND,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Product Domain ───────────────────────────────────────────────────────────
  ProductCreated: [DOMAIN_QUEUES.PRODUCT, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  ProductPriceUpdated: [DOMAIN_QUEUES.PRODUCT, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  ProductDeactivated: [
    DOMAIN_QUEUES.PRODUCT,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  ProductActivated: [
    DOMAIN_QUEUES.PRODUCT,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  StockAdded: [DOMAIN_QUEUES.PRODUCT, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  StockRemoved: [DOMAIN_QUEUES.PRODUCT, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  ProductReviewAdded: [
    DOMAIN_QUEUES.PRODUCT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  ProductReviewRemoved: [DOMAIN_QUEUES.PRODUCT, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  ProductReviewUpdated: [DOMAIN_QUEUES.PRODUCT, SYSTEM_QUEUES.AUDIT_ACTIVITY],
  ProductDiscountUpdated: [
    DOMAIN_QUEUES.PRODUCT,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Cart Domain ──────────────────────────────────────────────────────────────
  CartItemAdded: DOMAIN_QUEUES.CART, // excluded from audit intentionally
  CartItemRemoved: DOMAIN_QUEUES.CART,
  CartCleared: DOMAIN_QUEUES.CART,
  CartConverted: [DOMAIN_QUEUES.CART, SYSTEM_QUEUES.AUDIT_ACTIVITY],

  // ── Logistics Domain ─────────────────────────────────────────────────────────
  DriverAssigned: [
    DOMAIN_QUEUES.LOGISTICS,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DeliveryCompleted: [
    DOMAIN_QUEUES.LOGISTICS,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DeliveryFailed: [
    DOMAIN_QUEUES.LOGISTICS,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Payment Domain ───────────────────────────────────────────────────────────
  PaymentAuthorized: [
    DOMAIN_QUEUES.PAYMENT,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PaymentCaptured: [
    DOMAIN_QUEUES.PAYMENT,
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PaymentFailed: [
    DOMAIN_QUEUES.PAYMENT,
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  ManualPaymentRequested: [
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  ManualPaymentSubmitted: [
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  ManualPaymentConfirmed: [
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  ManualPaymentRejected: [
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RemainingPaymentRequested: [
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RemainingPaymentSubmitted: [
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RemainingPaymentConfirmed: [
    DOMAIN_QUEUES.PAYMENT,
    DOMAIN_QUEUES.ORDER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RemainingPaymentRejected: [
    DOMAIN_QUEUES.PAYMENT,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DriverPaymentWaitInstruction: [
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DriverPaymentConfirmedInstruction: [
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DriverReleaseCargoNotification: [
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  DriverReturnCargoNotification: [
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Refund Domain ────────────────────────────────────────────────────────────
  RefundInitiated: [
    DOMAIN_QUEUES.REFUND,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RefundCompleted: [
    DOMAIN_QUEUES.REFUND,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RefundFailed: [
    DOMAIN_QUEUES.REFUND,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_SECURITY,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
    SYSTEM_QUEUES.ADMIN_REFUND_RETRY,
  ],

  // ── Customer Domain ──────────────────────────────────────────────────────────
  CustomerCreated: [
    DOMAIN_QUEUES.CUSTOMER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  CustomerSubscribed: [
    DOMAIN_QUEUES.CUSTOMER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  LoyaltyPointsAwarded: [
    DOMAIN_QUEUES.CUSTOMER,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  AddressAdded: [DOMAIN_QUEUES.CUSTOMER, SYSTEM_QUEUES.AUDIT_ACTIVITY],

  // ── Subscription Plan Domain ─────────────────────────────────────────────────
  PlanActivated: [
    DOMAIN_QUEUES.SUBSCRIPTION_PLAN,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  PlanDeactivated: [
    DOMAIN_QUEUES.SUBSCRIPTION_PLAN,
    COMMAND_QUEUES.NOTIFICATION_EVENTS,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Notification Domain ──────────────────────────────────────────────────────
  NotificationSent: [COMMAND_QUEUES.NOTIFICATION_DISPATCH, SYSTEM_QUEUES.AUDIT_ACTIVITY],

  // ── Device Domain ─────────────────────────────────────────────────────────────
  UserDeviceRegistered: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  UserDeviceDeactivated: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],

  // ── Legacy User Events (Event suffix preserved from domain model) ─────────────
  UserDeletedEvent: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  UserRestoredEvent: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  RoleChangedEvent: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  UserActivatedEvent: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  UserDeactivatedEvent: [
    DOMAIN_QUEUES.USER,
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  SecurityAuditCreated: DOMAIN_QUEUES.AUTH,
  // ── Admin Management Actions (to User Module) ───────────────────────────────
  AdminForcedUserLogout: [COMMAND_QUEUES.ADMIN_TO_USER, SYSTEM_QUEUES.AUDIT_SECURITY],
  AdminRequestedUserPasswordReset: [COMMAND_QUEUES.ADMIN_TO_USER, SYSTEM_QUEUES.AUDIT_SECURITY],
  AdminRequestedUserSuspension: [COMMAND_QUEUES.ADMIN_TO_USER, SYSTEM_QUEUES.AUDIT_SECURITY],
  AdminRequestedUserReactivation: [COMMAND_QUEUES.ADMIN_TO_USER, SYSTEM_QUEUES.AUDIT_SECURITY],
  AdminDeactivated: [
    DOMAIN_QUEUES.AUTH, // For session invalidation
    COMMAND_QUEUES.ADMIN_TO_USER, // For user deactivation
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
  AdminReactivated: [
    COMMAND_QUEUES.ADMIN_TO_USER, // For user reactivation
    SYSTEM_QUEUES.AUDIT_CRITICAL,
    SYSTEM_QUEUES.AUDIT_ACTIVITY,
  ],
} as const;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Returns the queue(s) an event should be routed to.
 * Falls back to DEFAULT queue for unknown events so nothing is silently dropped.
 */
export function getQueuesForEvent(eventName: string): string[] {
  const queues = (DOMAIN_EVENT_QUEUES as Record<string, unknown>)[eventName];
  if (!queues) return [SYSTEM_QUEUES.DEFAULT];
  return Array.isArray(queues) ? queues : [queues as string];
}

/**
 * Checks whether an event is routed to COMMAND_QUEUES.NOTIFICATION_EVENTS.
 */
export function isNotificationEvent(eventName: string): boolean {
  const queues = getQueuesForEvent(eventName);
  return queues.includes(COMMAND_QUEUES.NOTIFICATION_EVENTS);
}

/**
 * Returns all unique queue names — used by EventsModule to register queues.
 */
export function getAllQueueNames(): string[] {
  const domainQueues = Object.values(DOMAIN_EVENT_QUEUES).flatMap((q) =>
    Array.isArray(q) ? q : [q],
  );
  return Array.from(
    new Set([
      ...domainQueues,
      ...Object.values(DOMAIN_QUEUES),
      ...Object.values(COMMAND_QUEUES),
      ...Object.values(SYSTEM_QUEUES),
    ]),
  );
}

// ─── Type exports ─────────────────────────────────────────────────────────────

export type EventType = keyof typeof DOMAIN_EVENT_QUEUES;

type DomainQueueValue = (typeof DOMAIN_EVENT_QUEUES)[EventType];
type ExtractQueues<T> = T extends readonly (infer U)[] ? U : T;

export type QueueName =
  | ExtractQueues<DomainQueueValue>
  | (typeof DOMAIN_QUEUES)[keyof typeof DOMAIN_QUEUES]
  | (typeof COMMAND_QUEUES)[keyof typeof COMMAND_QUEUES]
  | (typeof SYSTEM_QUEUES)[keyof typeof SYSTEM_QUEUES];
