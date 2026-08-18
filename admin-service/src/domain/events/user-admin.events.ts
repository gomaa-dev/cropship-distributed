import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type UserDeactivatedByAdminPayload = {
  userId: string;
  adminId: string;
  reason: string;
};

export class UserDeactivatedByAdminEvent extends DomainEvent<UserDeactivatedByAdminPayload> {
  readonly eventName = 'UserDeactivatedByAdmin';
}

export type UserReactivatedByAdminPayload = {
  userId: string;
  adminId: string;
};

export class UserReactivatedByAdminEvent extends DomainEvent<UserReactivatedByAdminPayload> {
  readonly eventName = 'UserReactivatedByAdmin';
}

