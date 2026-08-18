import { PrismaClient } from '@prisma/client';

import { isNotificationEvent } from '@shared/config/event-routing.config';
import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { DomainJobData } from '@shared/infra/events/domain-job-data.interface';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';
import { DuplicateException } from '@shared/modules/exception/exceptions/duplicate.exception';
import { ReferenceException } from '@shared/modules/exception/exceptions/reference.exception';

import { BasePersistenceStrategy } from './base-persistence.strategy';
import { TransactionContext } from './transaction-context';

// @shared/infrastructure/persistence/base-prisma.repository.ts

export abstract class BaseRepository<
  TDomain extends BaseAggregateRoot<TDomainProps> & { id: { value: string } },
  TDomainProps = any,
  TPersistenceProps extends { version: number } = any,
  TStrategy extends BasePersistenceStrategy<TDomain, TPersistenceProps, any, any> = any,
> {
  /**
   * 🏛️ Memory-efficient state tracking via WeakMap.
   * Automatic garbage collection when aggregates go out of scope.
   */
  protected readonly snapshots = new WeakMap<TDomain, TPersistenceProps>();

  constructor(
    protected readonly prisma: PrismaService,
    protected readonly strategy: TStrategy,
    protected readonly entityName: string,
  ) {}

  /**
   * Captures the aggregate's current state as the baseline for future diffs.
   * Must be called after loading from DB (in findById, findMany, etc.).
   */
  protected abstract trackState(aggregate: TDomain): void;

  async save(aggregate: TDomain, context?: TransactionContext): Promise<void> {
    const original = this.snapshots.get(aggregate);
    const isNew = !original;
    const events = aggregate.pullEvents();

    const executeInTx = async (tx: any) => {
      const delegate = (tx as any)[this.entityName];
      if (isNew) {
        // 1️⃣ Create new aggregate
        await delegate.create({
          data: this.strategy.toPrismaCreate(aggregate),
        });
      } else {
        // 2️⃣ Update existing aggregate
        // Guard: Ensure aggregate was tracked after loading
        if (!original) {
          throw new Error(
            `Cannot update ${this.entityName} [${aggregate.id.value}]: ` +
              `aggregate state not tracked. Did you call trackState() after loading?`,
          );
        }
        // the entity and its id , to update the children entities if there is any change happens to them
        const updateContext = await this.getUpdateContext(aggregate.id.value, tx as any);
        // "Surgical diff": only changed fields
        const updateInput = this.strategy.toPrismaUpdateWithDiff(aggregate, original, ...updateContext);
        // Optimization: Skip DB call if nothing changed
        if (Object.keys(updateInput).length === 0 && events.length === 0) {
          return;
        }
        // "Optimistic locking": enforced version check
        await delegate.update({
          where: this.getWhereClause(aggregate.id.value, original.version),
          data: updateInput,
        });
      }
      // 3️⃣ Persist domain events atomically
      await this.persistEvents(tx as any, events);
    };

    try {
      if (context?.tx) {
        await executeInTx(context.tx);
      } else {
        await this.prisma.$transaction(async (tx) => {
          await executeInTx(tx);
        });
      }
      // Success: Update baseline to current state
      this.trackState(aggregate);
    } catch (error) {
      this.handleSaveError(error, aggregate.id.value);
    }
  }

  /**
   * Hook to customize the where clause for updates.
   * Default is { id, version }.
   */
  protected getWhereClause(id: string, version: number): any {
    // If the id looks like a number, treat it as one, otherwise keep it a string
    const formattedId = isNaN(Number(id)) ? id : Number(id);
    return { id: formattedId, version };
  }

  protected getSnapshot(aggregate: TDomain): TPersistenceProps | undefined {
    return this.snapshots.get(aggregate);
  }

  /**
   * Override to provide context for complex updates (e.g., existing child IDs).
   * @example
   * protected async getUpdateContext(id: string, tx: PrismaClient) {
   *   const addresses = await tx.addressEntity.findMany({
   *     where: { customerId: id },
   *     select: { id: true }
   *   });
   *   return [addresses.map(a => a.id)]; // existingAddressIds
   * }

   */

  protected async getUpdateContext(id: string, tx: PrismaClient): Promise<any[]> {
    return [];
  }

  protected async persistEvents(tx: any, events: DomainEvent[]): Promise<void> {
    if (events.length === 0) return;

    await tx.outboxEntity.createMany({
      data: events.map((event) => {
        const recipientId = isNotificationEvent(event.eventName) ? event.getRecipientId() : null;

        const jobData: DomainJobData = {
          eventName: event.eventName,
          eventId: event.eventId,
          aggregateId: event.aggregateId,
          occurredAt: event.occurredAt.toISOString(),
          correlationId: event.correlationId,
          userId: event.userId,
          recipientId,
          causationId: event.causationId,
          payload: event.payload,
        };

        return {
          aggregateId: event.aggregateId,
          aggregateType: this.entityName,
          type: event.eventName,
          payload: JSON.stringify(jobData),
          status: 'PENDING',
          occurredAt: event.occurredAt,
        };
      }),
    });
  }

  private handleSaveError(error: any, id: string): never {
    // P2025: Record not found
    // In an update, this usually means the record with the given ID and version doesn't exist (Optimistic Lock)
    // In a create/update with 'connect', it means the related record doesn't exist.
    if (error.code === 'P2025' || error.code === 'P2016') {
      // We can try to infer if it was an optimistic lock failure by looking at the error message or context,
      // but a simple way is to check if the error mentions 'version' or if we were doing an update.
      const isOptimisticLock = error.message?.includes('version') || error.meta?.cause?.includes('version');

      if (isOptimisticLock) {
        throw new ConcurrencyException(
          `Optimistic lock failure: ${this.entityName} [${id}] was modified by another transaction`,
        );
      }

      throw new ReferenceException(
        `Related record not found for ${this.entityName} [${id}]: ${error.meta?.cause || error.message}`,
      );
    }

    // P2002: Unique constraint violation
    if (error.code === 'P2002') {
      throw new DuplicateException(`Unique constraint violation in ${this.entityName} [${id}]`);
    }

    // P2003: Foreign key constraint violation
    if (error.code === 'P2003') {
      throw new ReferenceException(
        `Foreign key constraint violation in ${this.entityName} [${id}]`,
      );
    }

    throw error;
  }
}

