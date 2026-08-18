import { DomainEvent } from '@shared/domain/base/domain-event.base';

import {
  AdminCreatedPayload,
  AdminDeactivatedPayload,
  AdminForcedUserLogoutPayload,
  AdminReactivatedPayload,
  AdminRequestedUserPasswordResetPayload,
  AdminRequestedUserReactivationPayload,
  AdminRequestedUserSuspensionPayload,
} from '@shared/contracts/admin/events/admin-management.payloads';

export class AdminForcedUserLogoutEvent extends DomainEvent<AdminForcedUserLogoutPayload> {
  readonly eventName = 'AdminForcedUserLogout';
}

export class AdminRequestedUserPasswordResetEvent extends DomainEvent<AdminRequestedUserPasswordResetPayload> {
  readonly eventName = 'AdminRequestedUserPasswordReset';
}

export class AdminRequestedUserSuspensionEvent extends DomainEvent<AdminRequestedUserSuspensionPayload> {
  readonly eventName = 'AdminRequestedUserSuspension';
}

export class AdminRequestedUserReactivationEvent extends DomainEvent<AdminRequestedUserReactivationPayload> {
  readonly eventName = 'AdminRequestedUserReactivation';
}

export class AdminCreatedEvent extends DomainEvent<AdminCreatedPayload> {
  readonly eventName = 'AdminCreated';
}

export class AdminDeactivatedEvent extends DomainEvent<AdminDeactivatedPayload> {
  readonly eventName = 'AdminDeactivated';
}

export class AdminReactivatedEvent extends DomainEvent<AdminReactivatedPayload> {
  readonly eventName = 'AdminReactivated';
}



