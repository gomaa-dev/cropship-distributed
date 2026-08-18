export interface DomainJobData<TPayload = unknown> {
  eventName: string;
  eventId: string;
  aggregateId: string;
  occurredAt: string;
  correlationId: string | null;
  userId: string | null;
  recipientId: string | null;
  causationId: string | null;
  payload: TPayload;
}
