export class EventPublishingException extends Error {
  constructor(eventType: string, reasons: string[]) {
    super(`Failed to publish ${eventType} to all configured queues. Reasons: ${reasons.join(', ')}`);
    this.name = 'EventPublishingException';
  }
}
