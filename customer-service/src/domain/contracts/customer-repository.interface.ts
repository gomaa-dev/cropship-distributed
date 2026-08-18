import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { Customer } from '../aggregates/customer/customer.aggregate';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

// ================================================================
// WRITE REPOSITORY - Domain Operations (Returns Aggregates)
// ================================================================

/**
 * ICustomerRepository - For modifying aggregates
 *
 * Purpose: Load aggregates, modify them, save them
 * Returns: Full Customer aggregate instances
 * Used by: Application Services (Commands)
 *
 * Rule: Every method here should return a Customer aggregate or void
 */
export abstract class ICustomerRepository {
  // ==================== BASIC CRUD ====================

  /**
   * Save customer (create or update)
   * Handles domain events within transaction
   */
  abstract save(customer: Customer, context?: TransactionContext): Promise<void>;

  /**
   * Find customer by ID for modification
   * Returns null if not found
   */
  abstract findById(id: CustomerId): Promise<Customer | null>;

  /**
   * Find customer by user ID
   * Each user has one customer profile
   */
  abstract findByUserId(userId: UserId): Promise<Customer | null>;

  /**
   * Delete customer (soft delete)
   */
  abstract delete(id: CustomerId, version: number): Promise<void>;

  /**
   * Check if customer exists (without loading aggregate)
   */
  abstract exists(id: CustomerId): Promise<boolean>;

  // ==================== DOMAIN-DRIVEN QUERIES ====================
  // These return full aggregates for business operations

  /**
   * Find customers needing subscription renewal
   * Returns full aggregates so we can call customer.renewSubscription()
   */
  abstract findSubscriptionsEndingSoon(
    daysThreshold: number,
    skip: number,
    take: number,
  ): Promise<ListResult<Customer>>;

  /**
   * Find customers with past due payments
   * Returns aggregates so we can call customer.markSubscriptionPastDue()
   */
  abstract findPastDueSubscriptions(): Promise<ListResult<Customer>>;

  /**
   * Find customers in trial period ending soon
   * Returns aggregates so we can call customer.endTrialPeriod()
   */
  abstract findTrialsEndingSoon(daysThreshold: number): Promise<ListResult<Customer>>;

  /**
   * Find customers by subscription plan (for plan migrations)
   * Returns aggregates so we can call customer.changeSubscriptionPlan()
   */
  abstract findBySubscriptionPlan(planId: SubscriptionPlanId): Promise<ListResult<Customer>>;

  // ==================== BATCH OPERATIONS ====================

  /**
   * Find multiple customers by IDs
   * Used for batch domain operations
   */
  abstract findByIds(ids: Array<CustomerId>): Promise<ListResult<Customer>>;

  /**
   * Save multiple customers in transaction
   * Used for bulk domain operations
   */
  abstract saveMany(customers: Customer[]): Promise<void>;
}


