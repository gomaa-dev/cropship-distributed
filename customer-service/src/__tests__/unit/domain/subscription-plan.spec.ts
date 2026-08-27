import { SubscriptionPlan } from '../../../domain/models/subscription-plan/subscription-plan.aggregate';
import { IntervalType } from '@shared/domain/enums';
import '@shared/testing/utils/expect-domain-event';
import { PlanNameUpdatedEvent } from '../../../domain/events/subscription-plan/plan-name-updated-event';
import { PlanPricingUpdatedEvent } from '../../../domain/events/subscription-plan/plan-pricing-updated-event';
import { PlanActivatedEvent } from '../../../domain/events/subscription-plan/plan-activated-event';
import { PlanDeactivatedEvent } from '../../../domain/events/subscription-plan/plan-deactivated-event';

describe('SubscriptionPlan Aggregate', () => {
  const validCommand = {
    name: 'Premium Plan',
    benefits: ['Free Delivery', 'Priority Support'],
    tierPricing: 1000, // $10.00
    interval: IntervalType.MONTHLY,
  };

  describe('create', () => {
    it('should create a valid plan', () => {
      const plan = SubscriptionPlan.create(validCommand);
      expect(plan.id.isUnassigned()).toBe(true);
      expect(plan.name).toBe('Premium Plan');
      expect(plan.isActive).toBe(true);
    });

    it('should throw if pricing is not positive', () => {
      expect(() => SubscriptionPlan.create({ ...validCommand, tierPricing: 0 }))
        .toThrow('Plan pricing must be positive');
    });

    it('should throw if trial period is negative', () => {
      expect(() => SubscriptionPlan.create({ ...validCommand, trialPeriodDays: -1 }))
        .toThrow('Trial period cannot be negative');
    });

    it('should throw if name is too long', () => {
      expect(() => SubscriptionPlan.create({ ...validCommand, name: 'a'.repeat(51) }))
        .toThrow('Plan name cannot exceed 50 characters');
    });
  });

  describe('commands', () => {
    it('should update name and emit event', () => {
      const plan = SubscriptionPlan.create(validCommand);
      plan.updateName('New Name');
      expect(plan.name).toBe('New Name');
      expect(plan).toHaveEmittedEvent(PlanNameUpdatedEvent);
    });

    it('should update pricing and emit event', () => {
      const plan = SubscriptionPlan.create(validCommand);
      plan.updatePricing(15); // $15.00
      expect(plan.pricing.decimal).toBe(15);
      expect(plan).toHaveEmittedEvent(PlanPricingUpdatedEvent);
    });

    it('should throw if price increase exceeds 100%', () => {
      const plan = SubscriptionPlan.create(validCommand);
      expect(() => plan.updatePricing(21)) // 110% increase from $10
        .toThrow('Price increase cannot exceed 100% at once');
    });

    it('should activate and deactivate', () => {
      const plan = SubscriptionPlan.create(validCommand);
      // Already active by default
      plan.deactivate();
      expect(plan.isActive).toBe(false);
      expect(plan).toHaveEmittedEvent(PlanDeactivatedEvent);

      plan.activate();
      expect(plan.isActive).toBe(true);
      expect(plan).toHaveEmittedEvent(PlanActivatedEvent);
    });

    it('should manage benefits', () => {
      const plan = SubscriptionPlan.create(validCommand);
      plan.addBenefit('Extra Feature');
      expect(plan.benefitsList).toContain('Extra Feature');

      plan.removeBenefit('Free Delivery');
      expect(plan.benefitsList).not.toContain('Free Delivery');
    });

    it('should throw if removing last benefit', () => {
      const plan = SubscriptionPlan.create({
        ...validCommand,
        benefits: ['Only One'],
      });
      expect(() => plan.removeBenefit('Only One'))
        .toThrow('Plan must have at least one benefit');
    });
  });
});
