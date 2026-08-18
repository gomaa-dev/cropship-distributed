import { Prisma } from '@prisma/client';
import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { IntervalType } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

import { PlanBenefits } from './subscription-plan/value-objects/plan-benefits.vo';
import { QuotaConfig, QuotaLimits } from './subscription-plan/value-objects/quota-limits.vo';

import { EarlyAccessEnabledEvent } from '../events/subscription-plan/early-access-enabled-event';
import { PlanActivatedEvent } from '../events/subscription-plan/plan-activated-event';
import { PlanBenefitAddedEvent } from '../events/subscription-plan/plan-benefit-added-event';
import { PlanBenefitRemovedEvent } from '../events/subscription-plan/plan-benefit-removed-event';
import { PlanDeactivatedEvent } from '../events/subscription-plan/plan-deactivated-event';
import { PlanNameUpdatedEvent } from '../events/subscription-plan/plan-name-updated-event';
import { PlanPricingUpdatedEvent } from '../events/subscription-plan/plan-pricing-updated-event';
import { TrialPeriodUpdatedEvent } from '../events/subscription-plan/trial-period-updated-event';
import {
  BenefitEmptyException,
  DaysExceedTotalException,
  EarlyAccessAlreadyInStateException,
  InactivePlanPricingUpdateException,
  InvalidCreditCalculationDaysException,
  InvalidPlanNameException,
  InvalidPlanPricingException,
  InvalidProRatingDaysException,
  InvalidTrialPeriodException,
  PlanAlreadyActiveException,
  PlanAlreadyInactiveException,
  PlanBenefitsEmptyException,
  PriceIncreaseExceededLimitException,
} from '../../domain/exceptions/customer.exceptions';

export interface SubscriptionPlanPersistenceProps {
  id?: number;
  name: string;
  description: string | null;
  benefits: Prisma.InputJsonArray;
  quotaLimits: Prisma.InputJsonValue | null;
  earlyAccessFlag: boolean;
  tierPricing: bigint;
  interval: IntervalType;
  trialPeriodDays: number | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

// 2. The Internal Shape (Domain) for reconstitution from persistance
export interface SubscriptionPlanProps {
  id: SubscriptionPlanId;
  name: string;
  description: string | null;
  benefits: PlanBenefits;
  quotaLimits: QuotaLimits | null;
  earlyAccessFlag: boolean;
  tierPricing: Money;
  interval: IntervalType;
  trialPeriodDays: number | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class SubscriptionPlan extends BaseAggregateRoot<SubscriptionPlanProps> {
  private constructor(private readonly _props: SubscriptionPlanProps) {
    super();
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): SubscriptionPlanProps {
    return {
      ...this._props,
    };
  }

  // ==================== FACTORY ====================

  // lifecycle initiation (ID will be assigned by database)
  static create(command: {
    name: string;
    description?: string;
    benefits: string[];
    quotaLimits?: Record<string, any>;
    earlyAccessFlag?: boolean;
    tierPricing: number;
    interval: IntervalType;
    trialPeriodDays?: number;
  }): SubscriptionPlan {
    // Business rule: Plan name must be unique (checked at repo level)

    // Business rule: Pricing must be positive
    if (command.tierPricing <= 0) {
      throw new InvalidPlanPricingException({ pricing: command.tierPricing });
    }

    // Business rule: Trial period must be reasonable
    if (command.trialPeriodDays !== undefined && command.trialPeriodDays < 0) {
      throw new InvalidTrialPeriodException({ days: command.trialPeriodDays, min: 0 });
    }

    if (command.trialPeriodDays !== undefined && command.trialPeriodDays > 90) {
      throw new InvalidTrialPeriodException({ days: command.trialPeriodDays, max: 90 });
    }

    return new SubscriptionPlan({
      id: SubscriptionPlanId.unassigned(),
      name: command.name,
      description: command.description || null,
      benefits: PlanBenefits.fromArray(command.benefits),
      quotaLimits: command.quotaLimits ? QuotaLimits.fromObject(command.quotaLimits) : null,
      earlyAccessFlag: command.earlyAccessFlag || false,
      tierPricing: Money.fromCents(command.tierPricing),
      interval: command.interval,
      trialPeriodDays: command.trialPeriodDays || null,
      isActive: true, // New plans are active by default
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
    });
  }

  // Rehydration via static method or Mapper (preferred)
  static rehydrate(props: SubscriptionPlanProps): SubscriptionPlan {
    return new SubscriptionPlan(props);
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    // Business rule: Plan name cannot be empty
    if (!this._props.name || this._props.name.trim().length === 0) {
      throw new InvalidPlanNameException({ required: true });
    }

    // Business rule: Plan name must be reasonable length
    if (this._props.name.length > 50) {
      throw new InvalidPlanNameException({ length: this._props.name.length, max: 50 });
    }

    // Business rule: Must have at least one benefit
    if (this._props.benefits.isEmpty) {
      throw new PlanBenefitsEmptyException({ required: true });
    }

    // Business rule: Pricing must be positive
    if (this._props.tierPricing.cents <= 0) {
      throw new InvalidPlanPricingException({ pricing: this._props.tierPricing.toString() });
    }
  }

  // ==================== COMMANDS ====================

  updateName(newName: string): void {
    if (!newName || newName.trim().length === 0) {
      throw new InvalidPlanNameException({ required: true });
    }

    if (newName.length > 50) {
      throw new InvalidPlanNameException({ length: newName.length, max: 50 });
    }

    const oldName = this._props.name;
    this._props.name = newName;
    this.touch();

    this.addEvent(
      new PlanNameUpdatedEvent(
        this._props.id.toString(),
        {
          oldName,
          newName,
        },
      ),
    );
  }

  updateDescription(description: string | null): void {
    this._props.description = description;
    this.touch();
  }

  updatePricing(newPriceDecimal: number): void {
    // Business rule: Cannot update pricing if plan is inactive
    if (!this._props.isActive) {
      throw new InactivePlanPricingUpdateException({ active: false });
    }

    if (newPriceDecimal <= 0) {
      throw new InvalidPlanPricingException({ pricing: newPriceDecimal });
    }
    const newPrice = Money.fromDecimal(newPriceDecimal);
    const currentCents = Number(this._props.tierPricing.cents);
    const newCents = Number(newPrice.cents);
    const increasePercentage = Math.abs(((newCents - currentCents) / currentCents) * 100);
    if (increasePercentage > 100) {
      throw new PriceIncreaseExceededLimitException({ percentage: increasePercentage, max: 100 });
    }

    const oldPrice = this._props.tierPricing;
    this._props.tierPricing = newPrice;
    this.touch();

    this.addEvent(
      new PlanPricingUpdatedEvent(
        this._props.id.toString(),
        {
          oldPrice: oldPrice.toString(),
          newPrice: newPrice.toString(),
        },
      ),
    );
  }

  addBenefit(benefit: string): void {
    if (!benefit || benefit.trim().length === 0) {
      throw new BenefitEmptyException({ required: true });
    }

    this._props.benefits = this._props.benefits.add(benefit);
    this.touch();

    this.addEvent(
      new PlanBenefitAddedEvent(
        this._props.id.toString(),
        {
          benefit: benefit.trim(), // The specific benefit added
          currentBenefitsCount: this._props.benefits.count, // Metadata: helps with ordering/sync checks
        },
      ),
    );
  }

  removeBenefit(benefit: string): void {
    // Business rule: Cannot remove last benefit
    if (this._props.benefits.count === 1) {
      throw new PlanBenefitsEmptyException({ min: 1 });
    }

    this._props.benefits = this._props.benefits.remove(benefit);
    this.touch();

    this.addEvent(
      new PlanBenefitRemovedEvent(
        this._props.id.toString(),
        {
          removedBenefit: benefit, // The specific "lost" feature
          remainingCount: this._props.benefits.count, // Metadata for state sync
        },
      ),
    );
  }

  updateQuotaLimits(quotaLimits: Record<string, any>): void {
    this._props.quotaLimits = QuotaLimits.fromObject(quotaLimits);
    this.touch();
  }

  clearQuotaLimits(): void {
    this._props.quotaLimits = null;
    this.touch();
  }

  enableEarlyAccess(): void {
    if (this._props.earlyAccessFlag) {
      throw new EarlyAccessAlreadyInStateException({ enabled: true });
    }

    this._props.earlyAccessFlag = true;
    this.touch();
  }

  disableEarlyAccess(): void {
    if (!this._props.earlyAccessFlag) {
      throw new EarlyAccessAlreadyInStateException({ enabled: false });
    }

    this._props.earlyAccessFlag = false;
    this.touch();

    this.addEvent(
      new EarlyAccessEnabledEvent(
        this._props.id.toString(),
        {
          planName: this._props.name, // Included for easier notification template rendering
        },
      ),
    );
  }

  updateTrialPeriod(days: number | null): void {
    if (days !== null) {
      if (days < 0) {
        throw new InvalidTrialPeriodException({ days, min: 0 });
      }

      if (days > 90) {
        throw new InvalidTrialPeriodException({ days, max: 90 });
      }
    }

    this._props.trialPeriodDays = days;
    this.touch();

    this.addEvent(
      new TrialPeriodUpdatedEvent(
        this._props.id.toString(),
        {
          newTrialDays: this._props.trialPeriodDays, // Can be number | null
        },
      ),
    );
  }

  activate(): void {
    if (this._props.isActive) {
      throw new PlanAlreadyActiveException({ active: true });
    }

    this._props.isActive = true;
    this.touch();

    this.addEvent(
      new PlanActivatedEvent(
        this._props.id.toString(),
        {
          planName: this._props.name,
        },
      ),
    );
  }

  deactivate(): void {
    if (!this._props.isActive) {
      throw new PlanAlreadyInactiveException({ active: false });
    }

    // Business rule: Cannot deactivate if it would leave no active plans
    // This should be checked at the service/repository level

    this._props.isActive = false;
    this.touch();

    this.addEvent(
      new PlanDeactivatedEvent(
        this._props.id.toString(),
        {
          planName: this._props.name,
        },
      ),
    );
  }

  override get id(): SubscriptionPlanId {
    return this._props.id;
  }

  get name(): string {
    return this._props.name;
  }

  get description(): string | null {
    return this._props.description;
  }

  get benefits(): PlanBenefits {
    return this._props.benefits;
  }

  get benefitsList(): ReadonlyArray<string> {
    return this._props.benefits.asArray;
  }

  get quotaLimits(): QuotaLimits | null {
    return this._props.quotaLimits;
  }

  get quotaLimitsObject(): QuotaConfig | null {
    const limits = this._props.quotaLimits?.toJSON();
    if (!limits || Object.keys(limits).length === 0) {
      return null;
    }
    return limits;
  }

  get hasEarlyAccess(): boolean {
    return this._props.earlyAccessFlag;
  }

  get pricing(): Money {
    return this._props.tierPricing;
  }

  get pricingAmount(): bigint {
    return this._props.tierPricing.cents;
  }

  get interval(): IntervalType {
    return this._props.interval;
  }

  get trialPeriodDays(): number | null {
    return this._props.trialPeriodDays;
  }

  get hasTrialPeriod(): boolean {
    return this._props.trialPeriodDays !== null && this._props.trialPeriodDays > 0;
  }

  get isActive(): boolean {
    return this._props.isActive;
  }

  get isAvailableForSubscription(): boolean {
    return this._props.isActive && this._props.tierPricing.cents > 0n;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  // ==================== BUSINESS RULES ====================

  // You pay only for the part you used.
  calculateProRatedPrice(daysUsed: number, totalDaysInPeriod: number): Money {
    if (daysUsed < 0 || totalDaysInPeriod <= 0) {
      throw new InvalidProRatingDaysException({ daysUsed, totalDaysInPeriod });
    }

    if (daysUsed > totalDaysInPeriod) {
      throw new DaysExceedTotalException({ daysUsed, totalDaysInPeriod });
    }

    const fullPriceCents = Number(this._props.tierPricing.cents);
    const proRatedCents = (fullPriceCents / totalDaysInPeriod) * daysUsed;
    return Money.fromCents(proRatedCents);
  }

  // money already paid that can be applied to the new plan when they upgrade their plan mid-cycle
  calculateUpgradeCredit(daysRemaining: number, totalDaysInPeriod: number): Money {
    if (daysRemaining < 0 || totalDaysInPeriod <= 0) {
      throw new InvalidCreditCalculationDaysException({ daysRemaining, totalDaysInPeriod });
    }

    if (daysRemaining > totalDaysInPeriod) {
      throw new DaysExceedTotalException({ daysRemaining, totalDaysInPeriod });
    }

    const fullPriceCents = Number(this._props.tierPricing.cents);
    const upgradeCreditCents = (fullPriceCents / totalDaysInPeriod) * daysRemaining;
    return Money.fromCents(upgradeCreditCents);
  }

  hasQuotaLimit(limitKey: string): boolean {
    return this._props.quotaLimits?.getBoolean(limitKey) || false;
  }

  getQuotaLimit(limitKey: string): number | null {
    const limit = this._props.quotaLimits?.getNumber(limitKey);
    return limit ?? null;
  }

  hasBenefit(benefit: string): boolean {
    return this._props.benefits.includes(benefit);
  }

  isMoreExpensiveThan(otherPlan: SubscriptionPlan): boolean {
    return this._props.tierPricing.isGreaterThan(otherPlan.pricing);
  }

  // ==================== PRIVATE HELPERS ====================

  private touch(): void {
    this._props.updatedAt = new Date();
  }
}


