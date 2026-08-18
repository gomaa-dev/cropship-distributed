export class ConcurrencyException extends Error {
  constructor(public readonly entityId: string, public readonly expectedVersion: number) {
    super(`Concurrency conflict detected for entity ${entityId} at version ${expectedVersion}. The entity has been modified by another transaction.`);
    this.name = 'ConcurrencyException';
  }
}
