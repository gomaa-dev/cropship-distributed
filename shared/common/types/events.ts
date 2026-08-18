export const NOTIFICATION_EVENTS = {
  SENT: 'notification.sent',
  FAILED: 'notification.failed',
} as const;

export const ORDER_EVENTS = {
  CREATED: 'order.created',
  CANCELLED: 'order.cancelled',
} as const;

export const AUTH_EVENTS = {
  USER_REGISTERED: 'user.registered',
  PASSWORD_CHANGED: 'password.changed',
  PASSWORD_RESET_REQUESTED: 'password.reset.requested',
  EMAIL_VERIFICATION_REQUESTED: 'email.verification.requested',
} as const;

export const QUEUES = {
  NOTIFICATIONS: 'notifications',
  HIGH_PRIORITY_NOTIFICATIONS: 'high-priority-notifications',
  LOW_PRIORITY_NOTIFICATIONS: 'low-priority-notifications',
} as const;

export const JOBS = {
  DISPATCH: 'dispatch',
} as const;
