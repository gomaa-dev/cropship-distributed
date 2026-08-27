import { UserId } from '@shared/domain/value-object/user-id.vo';

export interface DispatchNotificationCommand {
  readonly eventId: string;
  readonly eventCode: string;
  readonly aggregateId: string;
  readonly userId: UserId;
  readonly payload: Readonly<Record<string, any>>;
  readonly correlationId: string | null;
  readonly priority?: string;
}

