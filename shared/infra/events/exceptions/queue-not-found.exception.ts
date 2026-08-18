export class QueueNotFoundException extends Error {
  constructor(queueName: string) {
    super(`Queue '${queueName}' not found in DI container.`);
    this.name = 'QueueNotFoundException';
  }
}
