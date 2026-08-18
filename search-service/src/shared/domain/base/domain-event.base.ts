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
    this.aggregateId = aggregateId;
    this.payload = payload;
    this.eventId = options.eventId ?? (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'event-' + Math.random().toString(36).substr(2, 9));
    this.occurredAt = options.occurredAt ?? new Date();
    this.correlationId = options.correlationId ?? null;
    this.userId = options.userId ?? null;
    this.causationId = options.causationId ?? null;
  }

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
