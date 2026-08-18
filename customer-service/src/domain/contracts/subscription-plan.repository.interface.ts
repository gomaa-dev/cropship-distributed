import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

import { SubscriptionPlan } from '../../domain/aggregates/subscription-plan/subscription-plan.aggregate';

/**
 * ISubscriptionPlanRepository — Write Repository
 *
 * Purpose:
 * - Load aggregates
 * - Modify them
 * - Persist changes
 *
 * Returns:
 * - Full SubscriptionPlan aggregate instances or void
 *
 * Used by:
 * - Application Services (Commands / UseCases)
 *
 * Rule:
 * - Every method here MUST return an aggregate or void
 * - No primitives, no projections
 */
export abstract class ISubscriptionPlanRepository {
  // ==================== BASIC CRUD ====================

  /**
   * Save aggregate (create or update)
   * Must handle domain events atomically
   */
  abstract save(aggregate: SubscriptionPlan): Promise<void>;

  /**
   * Find aggregate by ID for modification
   * Returns null if not found
   */
  abstract findById(id: SubscriptionPlanId): Promise<SubscriptionPlan | null>;

  /**
   * Delete aggregate (soft delete)
   */
  abstract delete(id: SubscriptionPlanId, version: number): Promise<void>;

  /**
   * Check if aggregate exists (without loading it)
   */
  abstract exists(id: SubscriptionPlanId): Promise<boolean>;

  // ==================== BATCH OPERATIONS ====================

  /**
   * Find multiple aggregates by IDs
   * Used for batch domain operations
   */
  abstract findByIds(
    ids: SubscriptionPlanId[],
    page?: number,
    limit?: number,
  ): Promise<ListResult<SubscriptionPlan>>;

  /**
   * Save multiple aggregates in a single transaction
   */
  abstract saveMany(aggregates: SubscriptionPlan[]): Promise<void>;
}

