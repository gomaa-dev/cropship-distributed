import { CustomerAddressEntitySchema, CustomerEntitySchema } from 'generated/zod';
import { z } from 'zod';

import {
  CustomerCampaignDto,
  CustomerListDto,
  CustomerLoyaltyDto,
  CustomerWithAddressDto,
  CustomerWithTrialDto,
} from '../../../../domain/contracts/customer-read-repository.interface';

// ==========================================
// RELATION SCHEMAS
// ==========================================

const ActiveSubWithPlanSchema = z.object({
  ActiveSubscriptionEntity: z
    .object({
      status: z.string(),
      trialStart: z.coerce.date().optional(),
      trialEnd: z.coerce.date().optional(),
      SubscriptionPlanEntity: z
        .object({
          name: z.string(),
        })
        .nullable(),
    })
    .nullable(),
});

const AddressListSchema = z.object({
  addresses: z.array(
    CustomerAddressEntitySchema.pick({
      street: true,
      buildingNo: true,
      floor: true,
      landmark: true,
      notes: true,
      city: true,
      country: true,
      postalCode: true,
      latitude: true,
      longitude: true,
    }),
  ),
});

// ==========================================
// COMPOSITE RAW SCHEMAS (Using .extend for 0 warnings)
// ==========================================

export const PrismaCustomerListSchema = CustomerEntitySchema.pick({
  id: true,
  userId: true,
  type: true,
  loyaltyPoints: true,
  createdAt: true,
}).extend(ActiveSubWithPlanSchema.shape);

export const PrismaCustomerLoyaltySchema = CustomerEntitySchema.pick({
  id: true,
  userId: true,
  loyaltyPoints: true,
  createdAt: true,
});

export const PrismaCustomerWithAddressSchema = CustomerEntitySchema.pick({
  id: true,
  userId: true,
}).extend(AddressListSchema.shape);

export const PrismaCustomerTrialSchema = CustomerEntitySchema.pick({
  id: true,
  userId: true,
}).extend(ActiveSubWithPlanSchema.shape);

export const PrismaCustomerCampaignSchema = CustomerEntitySchema.pick({
  id: true,
  userId: true,
  type: true,
  loyaltyPoints: true,
}).extend({
  ActiveSubscriptionEntity: z.object({ status: z.string() }).nullable(),
  addresses: z.array(z.object({ country: z.string() })),
});

// Infer Types
export type PrismaCustomerListRaw = z.infer<typeof PrismaCustomerListSchema>;

// ==========================================
// THE MAPPER
// ==========================================

export class CustomerReadMapper {
  static toListDto(data: unknown): CustomerListDto {
    const raw = PrismaCustomerListSchema.parse(data);
    return {
      id: raw.id,
      userId: raw.userId,
      type: raw.type,
      name: raw.userId,
      email: '',
      loyaltyPoints: raw.loyaltyPoints,
      hasActiveSubscription: !!raw.ActiveSubscriptionEntity,
      subscriptionPlanName: raw.ActiveSubscriptionEntity?.SubscriptionPlanEntity?.name,
      totalOrders: 0,
      totalSpent: 0,
      lastOrderDate: undefined,
      createdAt: raw.createdAt,
    };
  }

  static toLoyaltyDto(data: unknown): CustomerLoyaltyDto {
    const raw = PrismaCustomerLoyaltySchema.parse(data);
    return {
      id: raw.id,
      name: raw.userId,
      email: '',
      loyaltyPoints: raw.loyaltyPoints,
      tier: this.calculateTier(raw.loyaltyPoints),
      totalSpent: 0,
      joinDate: raw.createdAt,
    };
  }

  static toWithTrialDto(data: unknown): CustomerWithTrialDto {
    const raw = PrismaCustomerTrialSchema.parse(data);
    const now = new Date();
    const sub = raw.ActiveSubscriptionEntity;

    return {
      id: raw.id,
      name: raw.userId,
      email: '',
      subscriptionPlanName: sub?.SubscriptionPlanEntity?.name || 'Free',
      trialStartDate: sub?.trialStart || now,
      trialEndDate: sub?.trialEnd || now,
      daysRemaining: sub?.trialEnd
        ? Math.ceil((sub.trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
        : 0,
    };
  }

  static toCampaignDto(data: unknown): CustomerCampaignDto {
    const raw = PrismaCustomerCampaignSchema.parse(data);
    return {
      id: raw.id,
      name: raw.userId,
      type: raw.type,
      email: '',
      phoneNumber: undefined,
      country: raw.addresses[0]?.country || 'Unknown',
      loyaltyPoints: raw.loyaltyPoints,
      hasActiveSubscription: !!raw.ActiveSubscriptionEntity,
      lastOrderDate: undefined,
      tags: [],
    };
  }

  static toWithAddressDto(data: unknown): CustomerWithAddressDto {
    const raw = PrismaCustomerWithAddressSchema.parse(data);
    const defaultAddress = raw.addresses[0]
      ? {
          ...raw.addresses[0],
          country: raw.addresses[0].country,
          postalCode: raw.addresses[0].postalCode || '',
          latitude: raw.addresses[0].latitude ?? 0,
          longitude: raw.addresses[0].longitude ?? 0,
        }
      : null;

    return {
      id: raw.id,
      name: raw.userId,
      email: '',
      defaultAddress,
    };
  }

  // Iterators
  static toListDtoMany(items: unknown[]) {
    return items.map((i) => this.toListDto(i));
  }
  static toLoyaltyDtoMany(items: unknown[]) {
    return items.map((i) => this.toLoyaltyDto(i));
  }
  static toWithTrialDtoMany(items: unknown[]) {
    return items.map((i) => this.toWithTrialDto(i));
  }
  static toCampaignDtoMany(items: unknown[]) {
    return items.map((i) => this.toCampaignDto(i));
  }
  static toWithAddressDtoMany(items: unknown[]) {
    return items.map((i) => this.toWithAddressDto(i));
  }

  private static calculateTier(points: number): 'bronze' | 'silver' | 'gold' | 'platinum' {
    if (points >= 5000) return 'platinum';
    if (points >= 1000) return 'gold';
    if (points >= 500) return 'silver';
    return 'bronze';
  }
}

