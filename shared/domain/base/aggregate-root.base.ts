import { DomainEvent } from './domain-event.base';

export abstract class BaseAggregateRoot<TProps = any> {
  private _domainEvents: DomainEvent[] = [];
  private _version: number = 0;

  public abstract get id(): any;
  public abstract getOriginalState(): TProps;

  /**
   * Records a domain event within the aggregate.
   * This is protected so only the child (Cart, Order, etc.) can record events.
   */
  protected addEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  /**
   * Returns a copy of the recorded events and clears the internal list.
   * This ensures events are only "pulled" once per transaction.
   * used by repos , to collect side effects before committing the transaction.
   */
  public pullEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }

  /**
   * Returns current events without clearing them. Useful for unit testing.
   */
  public get domainEvents(): DomainEvent[] {
    return [...this._domainEvents];
  }

  /**
   * Version management for Optimistic Concurrency
   */
  public get version(): number {
    return this._version;
  }

  /**
   * Used by Repositories to hydrate the version from the database.
   * Internal/Infrastructure use only.
   */
  public hydrateVersion(version: number): void {
    this._version = version;
  }
}
