import { DomainEvent } from './domain-event.base';

export abstract class BaseAggregateRoot<TProps = any> {
  private _domainEvents: DomainEvent[] = [];
  private _version: number = 1;

  constructor(
    protected readonly _id?: any,
    protected readonly props?: TProps
  ) {}

  public get id(): any {
    return this._id;
  }

  public getOriginalState(): TProps {
    return this.props as TProps;
  }

  protected addEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  public addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  public pullEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }

  public clearEvents(): void {
    this._domainEvents = [];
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
