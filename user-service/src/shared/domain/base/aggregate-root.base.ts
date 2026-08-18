import { DomainEvent } from './domain-event.base';

export abstract class BaseAggregateRoot<TProps = any> {
  private _domainEvents: DomainEvent[] = [];
  private _version: number = 1;

  public abstract get id(): any;
  public abstract getOriginalState(): TProps;

  protected addEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  public pullEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }

  public get domainEvents(): DomainEvent[] {
    return [...this._domainEvents];
  }

  public get version(): number {
    return this._version;
  }

  public hydrateVersion(version: number): void {
    this._version = version;
  }
}
