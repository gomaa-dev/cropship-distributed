import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { Customer, CustomerProps } from '../../../domain/aggregates/customer/customer.aggregate';
import { CustomerPersistenceMapper, CustomerPersistenceProps } from './customer-persistence.mapper';

/**
 * Customer Persistence Strategy
 * Handles conversion from Customer aggregate to Prisma inputs
 * Extends base strategy for reusable diff/equality logic
 */
@Injectable()
export class CustomerPersistenceStrategy extends BasePersistenceStrategy<
  Customer,
  CustomerProps,
  CustomerPersistenceProps,
  Prisma.CustomerEntityCreateInput,
  Prisma.CustomerEntityUpdateInput
> {
  /**
   * ATOMIC CREATE
   * Used for the first time a Customer is saved.
   */
  toPrismaCreate(customer: Customer): Prisma.CustomerEntityCreateInput {
    const props = CustomerPersistenceMapper.toPersistence(customer);

    return {
      id: props.id,
      user: { connect: { id: props.userId } },
      gatewayCustomerId: props.gatewayCustomerId,
      paymentGateway: props.paymentGateway,
      type: props.type,
      loyaltyPoints: props.loyaltyPoints,
      createdAt: props.createdAt,
      version: 1, // 🎯 Initial version
      ActiveSubscriptionEntity: props.ActiveSubscriptionEntity
        ? { create: props.ActiveSubscriptionEntity }
        : undefined,
      addresses: {
        create: props.addresses,
      },
    };
  }

  /**
   * SURGICAL DIFF STRATEGY (Recommended Production Way)
   * Most efficient update path. Only touches what changed.
   *
   * @param customer - The current customer aggregate
   * @param original - The original persistence state (for diffing)
   * @param existingAddressIds - IDs of addresses already in DB
   * @param hasExistingSubscription - Whether a subscription exists
   */
  toPrismaUpdateWithDiff(
    customer: Customer,
    original: CustomerPersistenceProps,
    existingAddressIds: string[],
    hasExistingSubscription: boolean = false,
  ): Prisma.CustomerEntityUpdateInput {
    const current = CustomerPersistenceMapper.toPersistence(customer);

    // 🎯 Use base class to compute scalar field diff
    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'createdAt', 'version'],
      excludeFields: ['addresses', 'ActiveSubscriptionEntity'], // Handle separately
      includeVersion: true, // Auto-increment version
    });

    // 🎯 Use base class for address delta calculation
    const addressDelta = this.computeArrayDelta(existingAddressIds, current.addresses as any);

    return {
      ...scalarDiff,

      // Soft delete handling
      ...(customer.isActive && { deletedAt: null }),
      ...(customer.isDeleted &&
        current.deletedAt && {
          deletedAt: current.deletedAt,
        }),

      // 🎯 Use base class for subscription upsert
      ActiveSubscriptionEntity: this.buildOneToOneUpsert(
        current.ActiveSubscriptionEntity,
        hasExistingSubscription,
        ['id', 'createdAt'],
      ),

      // 🎯 Surgical address updates
      addresses: {
        ...(addressDelta.toDelete.length > 0 && {
          deleteMany: { id: { in: addressDelta.toDelete } },
        }),
        ...(addressDelta.toCreate.length > 0 && {
          create:
            addressDelta.toCreate as unknown as Prisma.CustomerAddressEntityCreateWithoutCustomerInput[],
        }),
        ...(addressDelta.toUpdate.length > 0 && {
          update: (
            addressDelta.toUpdate as unknown as Array<{ id: string } & Record<string, unknown>>
          ).map((addr) => ({
            where: { id: addr.id },
            data: {
              ...addr,
              id: undefined, // Protect PK
              customerId: undefined, // Protect FK
              createdAt: undefined, // Protect timestamp
            },
          })),
        }),
      },
    };
  }

  /**
   * REPLACE STRATEGY
   * Simple but high DB churn. Use only for entities with very few records.
   * Not recommended for production use - prefer toPrismaUpdateWithDiff
   */
  toPrismaUpdate(customer: Customer): Prisma.CustomerEntityUpdateInput {
    const props = CustomerPersistenceMapper.toPersistence(customer);

    return {
      gatewayCustomerId: props.gatewayCustomerId,
      paymentGateway: props.paymentGateway,
      type: props.type,
      loyaltyPoints: props.loyaltyPoints,
      updatedAt: props.updatedAt,
      version: { increment: 1 }, // 🎯 Manual version increment

      // 🎯 Use base class for subscription upsert
      ActiveSubscriptionEntity: this.buildOneToOneUpsert(
        props.ActiveSubscriptionEntity, // ⬅️ No more toSubscriptionData()!
        true, // assume it exists
        ['id', 'createdAt'],
      ),

      addresses: {
        deleteMany: {}, // Atomic wipe
        create: props.addresses, // Atomic re-insert
      },
    };
  }
}

