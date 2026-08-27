/* eslint-disable @typescript-eslint/no-namespace */
import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { DomainEvent } from '@shared/domain/base/domain-event.base';

declare global {
  namespace jest {
    interface Matchers<R> {
      toHaveEmittedEvent(eventType: new (...args: any[]) => DomainEvent): R;
    }
  }
}

expect.extend({
  toHaveEmittedEvent(
    aggregate: BaseAggregateRoot,
    eventType: new (...args: any[]) => DomainEvent
  ) {
    const events = (aggregate as any).domainEvents || [];
    const found = events.some((e: any) => e instanceof eventType);

    const pass = found;
    if (pass) {
      return {
        message: () =>
          `Expected aggregate NOT to have emitted event ${eventType.name}`,
        pass: true,
      };
    } else {
      const emittedEvents = events
        .map((e: any) => e.constructor.name)
        .join(', ');
      return {
        message: () =>
          `Expected aggregate to have emitted event ${
            eventType.name
          }, but it emitted: [${emittedEvents || 'no events'}]`,
        pass: false,
      };
    }
  },
});
