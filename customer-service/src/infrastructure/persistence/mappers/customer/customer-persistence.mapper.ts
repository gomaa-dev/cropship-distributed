import { Prisma } from '@prisma/client';
import { CustomerEntitySchema } from 'generated/zod';
import { CustomerType } from '@shared/domain/enums';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { Customer } from '../../../domain/aggregates/customer/customer.aggregate';
import { LoyaltyPoints } from '../../../../domain/aggregates/customer/value-objects/loyality-points.vo';
import { ActiveSubscriptionPersistenceMapper } from './active-subscription-persistence.mapper';
import { AddressPersistenceMapper } from './customer-address-persistence.mapper';

export interface CustomerPersistenceProps {
  id: string;
  userId: string;
  gatewayCustomerId: string | null;
  paymentGateway: string | null;
  referralCode: string | null;
  type: CustomerType;
  loyaltyPoints: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
  subscriptionPlanId: number | null;
  ActiveSubscriptionEntity: Prisma.ActiveSubscriptionEntityCreateWithoutCustomerInput | null;
  addresses: Prisma.CustomerAddressEntityCreateWithoutCustomerInput[];
}

export type CustomerWithRelations = Prisma.CustomerEntityGetPayload<{
  include: {
    addresses: true;
    ActiveSubscriptionEntity: true;
  };
}>;

export class CustomerPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: unknown): Customer {
    // Validates basic fields
    const validated = CustomerEntitySchema.parse(raw);

    // Cast to the generated Prisma type to access relations safely
    const data = raw as CustomerWithRelations;

    return Customer.rehydrate({
      id: CustomerId.fromString(validated.id),
      userId: UserId.fromString(validated.userId),
      gatewayCustomerId: (validated as any).gatewayCustomerId ?? null,
      paymentGateway: (validated as any).paymentGateway ?? null,
      referralCode: validated.referralCode ?? null,
      type: validated.type as CustomerType,
      loyaltyPoints: LoyaltyPoints.fromNumber(validated.loyaltyPoints),
      activeSubscription: data.ActiveSubscriptionEntity
        ? ActiveSubscriptionPersistenceMapper.toDomain(data.ActiveSubscriptionEntity)
        : null,
      addresses: (data.addresses || []).map((addr) => AddressPersistenceMapper.toDomain(addr)),
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      deletedAt: validated.deletedAt ?? null,
      version: validated.version,
    });
  }

  static toDomainMany(raw: unknown[]): Customer[] {
    return raw.map((i) => this.toDomain(i));
  }

  /**
   * DOMAIN -> PERSISTENCE
   * Uses the Standardized Type Protocol: returns PersistenceProps
   */
  static toPersistence(customer: Customer): CustomerPersistenceProps {
    return {
      id: customer.id.toString(),
      userId: customer.userId.value,
      gatewayCustomerId: customer.gatewayCustomerId,
      paymentGateway: customer.paymentGateway,
      referralCode: customer.referralCode,
      type: customer.type,
      loyaltyPoints: customer.loyaltyPoints.points,
      createdAt: customer.createdAt,
      updatedAt: customer.updatedAt,
      deletedAt: customer.deletedAt,
      version: customer.version,
      subscriptionPlanId: customer.activeSubscription
        ? Number(customer.activeSubscription.planId.toString())
        : null,

      // RELATIONS: Using child mappers which now return CreateWithoutParent types
      ActiveSubscriptionEntity: customer.activeSubscription
        ? ActiveSubscriptionPersistenceMapper.toPersistence(customer.activeSubscription)
        : null,
      addresses: customer.addresses.map((addr) => AddressPersistenceMapper.toPersistence(addr)),
    };
  }
}


