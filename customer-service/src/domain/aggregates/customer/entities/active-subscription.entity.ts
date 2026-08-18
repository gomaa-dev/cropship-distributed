/**
 * ACTIVE SUBSCRIPTION ENTITY
 *
 * This is a LOCAL ENTITY within the Customer aggregate.
 * It owns all subscription-related state including:
 * - Benefits (snapshotted from plan)
 * - Quota Limits (snapshotted from plan)
 * - Locked-in price (frozen at signup)
 * - Billing cycle tracking (for quota resets & renewals)
 * - Billing reference (Stripe/PayPal ID)
 * - Trial period
 *
 * This ensures the Customer aggregate is the SINGLE SOURCE OF TRUTH
 * for subscription state, following DDD principles.
 */
import * as crypto from 'crypto';
import { Money } from '@shared/domain/value-object/money.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

import { SubscriptionStatus } from '../../../enums/subscription-status.type';
import {
  BillingReferenceAlreadySetException,
  InvalidSubscriptionStateTransitionException,
  NotInTrialPeriodException,
  PlanAlreadyInactiveException,
  UnsupportedIntervalException,
} from '../../../domain/exceptions/customer.exceptions';

interface ActiveSubscriptionProps {
  id: string;
  customerId: string;
  planId: SubscriptionPlanId;
  planName: string;
  lockedInPrice: Money;
  interval: string;
  benefits: ReadonlyArray<string>;
  quotaLimits: Record<string, any> | null;
  trialPeriodDays: number | null;
  billingCycleReference: string | null;
  status: SubscriptionStatus;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  trialEnd: Date | null;
  subscribedAt: Date;
  canceledAt: Date | null;
  cancelReason: string | null;
  createdAt: Date;
}

export class ActiveSubscription {
  private constructor(private readonly _props: ActiveSubscriptionProps) {}

  // ==================== FACTORY ====================

  static create(params: {
    customerId: string;
    planId: SubscriptionPlanId;
    planName: string;
    lockedInPrice: number;
    interval: string;
    benefits: ReadonlyArray<string>;
    quotaLimits: Record<string, any> | null;
    trialPeriodDays: number | null;
  }): ActiveSubscription {
    const now = new Date();
    const status = params.trialPeriodDays ? 'trialing' : 'active';

    const { currentPeriodStart, currentPeriodEnd, trialEnd } = this.calculateBillingDates(
      now,
      params.interval,
      params.trialPeriodDays,
    );

    return new ActiveSubscription({
      id: crypto.randomUUID(),
      customerId: params.customerId,
      planId: params.planId,
      planName: params.planName,
      lockedInPrice: Money.fromCents(params.lockedInPrice),
      interval: params.interval,
      benefits: params.benefits,
      quotaLimits: params.quotaLimits,
      trialPeriodDays: params.trialPeriodDays,
      billingCycleReference: null,
      status,
      currentPeriodStart,
      currentPeriodEnd,
      trialEnd,
      subscribedAt: now,
      canceledAt: null,
      cancelReason: null,
      createdAt: now,
    });
  }

  static rehydrate(data: ActiveSubscriptionProps): ActiveSubscription {
    return new ActiveSubscription(data);
  }

  // ==================== BILLING CYCLE CALCULATIONS ====================

  private static calculateBillingDates(
    startDate: Date,
    interval: string,
    trialPeriodDays: number | null,
  ): {
    currentPeriodStart: Date;
    currentPeriodEnd: Date;
    trialEnd: Date | null;
  } {
    const currentPeriodStart = new Date(startDate);
    let currentPeriodEnd: Date;
    let trialEnd: Date | null = null;

    if (trialPeriodDays) {
      trialEnd = new Date(startDate);
      trialEnd.setDate(trialEnd.getDate() + trialPeriodDays);
    }

    switch (interval.toUpperCase()) {
      case 'MONTHLY':
        currentPeriodEnd = new Date(startDate);
        currentPeriodEnd.setMonth(currentPeriodEnd.getMonth() + 1);
        break;
      case 'YEARLY':
        currentPeriodEnd = new Date(startDate);
        currentPeriodEnd.setFullYear(currentPeriodEnd.getFullYear() + 1);
        break;
      case 'WEEKLY':
        currentPeriodEnd = new Date(startDate);
        currentPeriodEnd.setDate(currentPeriodEnd.getDate() + 7);
        break;
      default:
        throw new UnsupportedIntervalException({ interval });
    }

    return { currentPeriodStart, currentPeriodEnd, trialEnd };
  }

  // ==================== COMMANDS ====================

  setBillingReference(externalId: string): void {
    if (this._props.billingCycleReference) {
      throw new BillingReferenceAlreadySetException();
    }
    this._props.billingCycleReference = externalId;
  }

  cancel(reason?: string): void {
    if (this.isCanceled) {
      throw new PlanAlreadyInactiveException();
    }
    this._props.status = SubscriptionStatus.CANCELED;
    this._props.canceledAt = new Date();
    this._props.cancelReason = reason || null;
  }

  markPastDue(): void {
    if (this.isCanceled) {
      throw new InvalidSubscriptionStateTransitionException({
        status: this._props.status,
        action: 'markPastDue',
      });
    }
    this._props.status = SubscriptionStatus.PAST_DUE;
  }

  reactivate(): void {
    if (!this.isPastDue) {
      throw new InvalidSubscriptionStateTransitionException({
        status: this._props.status,
        action: 'reactivate',
      });
    }
    this._props.status = SubscriptionStatus.ACTIVE;
  }

  endTrial(): void {
    if (!this.isTrialing) {
      throw new NotInTrialPeriodException();
    }
    this._props.status = this._props.billingCycleReference
      ? SubscriptionStatus.ACTIVE
      : SubscriptionStatus.CANCELED;
    this._props.trialEnd = null;
  }

  advanceBillingPeriod(): void {
    if (this.isCanceled) {
      throw new InvalidSubscriptionStateTransitionException({
        status: this._props.status,
        action: 'advanceBillingPeriod',
      });
    }
    const now = new Date();
    const isLateRenewal = now > this._props.currentPeriodEnd;
    this._props.currentPeriodStart = isLateRenewal
      ? new Date(now)
      : new Date(this._props.currentPeriodEnd);

    const { currentPeriodEnd } = ActiveSubscription.calculateBillingDates(
      this._props.currentPeriodStart,
      this._props.interval,
      null,
    );
    this._props.currentPeriodEnd = currentPeriodEnd;

    if (this.isTrialing || this.isPastDue) {
      this._props.status = SubscriptionStatus.ACTIVE;
    }
  }

  changePlan(params: {
    planId: SubscriptionPlanId;
    planName: string;
    lockedInPrice: Money;
    interval: string;
    benefits: ReadonlyArray<string>;
    quotaLimits: Record<string, any> | null;
  }): void {
    if (this.isCanceled) {
      throw new InvalidSubscriptionStateTransitionException({
        status: this._props.status,
        action: 'changePlan',
      });
    }
    this._props.planId = params.planId;
    this._props.lockedInPrice = params.lockedInPrice;
    this._props.planName = params.planName;
    this._props.interval = params.interval;
    this._props.benefits = params.benefits;
    this._props.quotaLimits = params.quotaLimits;
  }

  // ==================== GETTERS ====================

  get id(): string {
    return this._props.id;
  }
  get customerId(): string {
    return this._props.customerId;
  }
  get planId(): SubscriptionPlanId {
    return this._props.planId;
  }
  get planName(): string {
    return this._props.planName;
  }
  get lockedInPrice(): Money {
    return this._props.lockedInPrice;
  }
  get interval(): string {
    return this._props.interval;
  }
  get benefits(): ReadonlyArray<string> {
    return this._props.benefits;
  }
  get quotaLimits(): Record<string, any> | null {
    return this._props.quotaLimits;
  }
  get billingCycleReference(): string | null {
    return this._props.billingCycleReference;
  }
  get status(): SubscriptionStatus {
    return this._props.status;
  }
  get currentPeriodStart(): Date {
    return this._props.currentPeriodStart;
  }
  get currentPeriodEnd(): Date {
    return this._props.currentPeriodEnd;
  }
  get trialEnd(): Date | null {
    return this._props.trialEnd;
  }
  get subscribedAt(): Date {
    return this._props.subscribedAt;
  }
  get canceledAt(): Date | null {
    return this._props.canceledAt;
  }
  get cancelReason(): string | null {
    return this._props.cancelReason;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get trialPeriodDays(): number | null {
    return this._props.trialPeriodDays;
  }

  // ==================== COMPUTED GETTERS & CHECKS ====================

  get isActive(): boolean {
    return (
      this._props.status === SubscriptionStatus.ACTIVE ||
      this._props.status === SubscriptionStatus.TRIALING
    );
  }
  get isTrialing(): boolean {
    return this._props.status === SubscriptionStatus.TRIALING;
  }
  get isCanceled(): boolean {
    return this._props.status === SubscriptionStatus.CANCELED;
  }
  get isPastDue(): boolean {
    return this._props.status === SubscriptionStatus.PAST_DUE;
  }
  get daysUntilRenewal(): number {
    const now = new Date();
    const diffMs = this._props.currentPeriodEnd.getTime() - now.getTime();
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }
  get daysRemainingInTrial(): number | null {
    if (!this._props.trialEnd) return null;
    const now = new Date();
    const diffMs = this._props.trialEnd.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }

  isInCurrentPeriod(date: Date = new Date()): boolean {
    return date >= this._props.currentPeriodStart && date < this._props.currentPeriodEnd;
  }

  shouldResetQuotas(now: Date = new Date()): boolean {
    return now >= this._props.currentPeriodEnd;
  }

  hasQuotaLimit(limitKey: string): boolean {
    if (!this._props.quotaLimits) return false;

    return limitKey in this._props.quotaLimits;
  }

  getQuotaLimit(limitKey: string): any {
    return this._props.quotaLimits ? this._props.quotaLimits[limitKey] : null;
  }

  hasBenefit(benefit: string): boolean {
    return this._props.benefits.includes(benefit);
  }

  toObject(): ActiveSubscriptionProps {
    return { ...this._props };
  }
}


