import { ClsServiceManager } from 'nestjs-cls';

export interface DomainEventOptions {
  correlationId?: string;
  eventId?: string;
  occurredAt?: Date;
  causationId?: string;
  userId?: string;
}

export abstract class DomainEvent<TPayload = unknown> {
  public readonly eventId: string;
  public readonly aggregateId: string;
  public readonly occurredAt: Date;
  public readonly correlationId: string | null;
  public readonly userId: string | null;
  public readonly causationId: string | null;
  public readonly payload: TPayload;
  abstract readonly eventName: string;

  constructor(
    aggregateId: string,
    payload: TPayload,
    options: DomainEventOptions = {},
  ) {
    const cls = ClsServiceManager.getClsService();

    this.aggregateId = aggregateId;
    this.payload = payload;
    this.eventId = options.eventId ?? crypto.randomUUID();
    this.occurredAt = options.occurredAt ?? new Date();
    this.correlationId = options.correlationId ?? cls?.getId() ?? null;
    this.userId = options.userId ?? cls?.get('userId') ?? null;
    this.causationId = options.causationId ?? null;
  }

  /**
   * Who should receive a notification for this event.
   * Default: self-action → actor (this.userId) is recipient.
   * Delegated events MUST override this method.
   */
  public getRecipientId(): string {
    if (!this.userId || typeof this.userId !== 'string' || this.userId.trim() === '') {
      throw new Error(
        `${this.eventName}: no recipient resolvable (userId is null and getRecipientId() not overridden)`,
      );
    }
    return this.userId.trim();
  }

  public isLoggable(): boolean {
    return false;
  }

  public getEventVersion(): number {
    return 1;
  }
}
