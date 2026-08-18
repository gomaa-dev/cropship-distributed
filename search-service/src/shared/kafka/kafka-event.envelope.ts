export interface KafkaEventEnvelope<T = any> {
  eventId: string;
  eventType: string;
  aggregateId: string;
  aggregateType: string;
  producerService: string;
  timestamp: string;
  correlationId?: string;
  version: number;
  payload: T;
}
