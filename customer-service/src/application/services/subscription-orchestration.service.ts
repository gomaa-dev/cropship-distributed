import { Injectable, Logger } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { ISubscriptionPlanRepository } from '../../domain/contracts/subscription-plan.repository.interface';
import { IAnalyticsGateway } from '../interfaces/analytics.gateway.interface';
import { IBillingGateway } from '../interfaces/billing.gateway.interface';

/**
 * APPLICATION SERVICE RESPONSIBILITY:
 * - Orchestrate use cases across aggregates
 * - Handle external integrations (payment gateways, emails, analytics)
 * - Coordinate transactions
 * - NEVER contain business rules (those belong in aggregates)
 */
@Injectable()
export class SubscriptionOrchestrationService {
  protected readonly logger = new Logger(SubscriptionOrchestrationService.name);

  constructor(
    private readonly customerRepository: ICustomerRepository,
    private readonly planRepository: ISubscriptionPlanRepository,
    // Infrastructure gateways (anti-corruption layer)
    private readonly billingGateway: IBillingGateway,
    private readonly analyticsGateway: IAnalyticsGateway,
  ) {}

  async handleCustomerSubscribed(payload: {
    aggregateId: string;
    planId: number;
    planName: string;
    price: number;
  }): Promise<void> {
    const { aggregateId, planId, planName, price } = payload;

    // ==================== LOAD AGGREGATES ====================
    const customerIdVo = CustomerId.fromString(aggregateId);
    const planIdVo = SubscriptionPlanId.fromNumber(planId);
    const [customer, plan] = await Promise.all([
      this.customerRepository.findById(customerIdVo),
      this.planRepository.findById(planIdVo),
    ]);

    if (!customer) {
      throw new Error(`Customer ${aggregateId} not found`);
    }

    if (!plan) {
      throw new Error(`Plan ${planIdVo.toString()} not found`);
    }

    if (!plan.isActive) {
      throw new Error(`Plan ${planName} is no longer active`);
    }

    // ==================== DOMAIN OPERATION ====================
    // Let the Customer aggregate manage its own subscription state
    customer.activateSubscription({
      planId: planIdVo,
      planName,
      price, // Locked-in price from event
      interval: plan.interval,
      benefits: plan.benefitsList,
      quotaLimits: plan.quotaLimitsObject,
      trialPeriodDays: plan.trialPeriodDays,
      hasEarlyAccess: plan.hasEarlyAccess,
    });

    // ==================== EXTERNAL INTEGRATIONS ====================
    // These are SIDE-EFFECTS, not domain logic

    // 1. Initialize billing in payment gateway (Stripe/PayPal)
    const billingCycle = await this.billingGateway.createSubscription({
      customerId: customerIdVo,
      planId: planIdVo,
      planName,
      amount: price,
      interval: plan.interval,
      trialPeriodDays: plan.trialPeriodDays,
    });

    this.logger.log({ externalId: billingCycle.externalId, aggregateId }, `Billing cycle created: ${billingCycle.externalId} for customer ${aggregateId}`);

    // 2. Update customer with billing cycle reference
    customer.setBillingCycleReference(billingCycle.externalId);

    // 3. Persist the updated customer aggregate
    await this.customerRepository.save(customer);

    // 4. Schedule trial expiry notification (if applicable)
    if (plan.hasTrialPeriod) {
      await this.billingGateway.scheduleTrialExpiryNotification({
        customerId: customerIdVo,
        planName,
        trialEndDate: billingCycle.trialEndDate,
        notifyAt: billingCycle.trialEndDate
          ? new Date(billingCycle.trialEndDate.getTime() - 3 * 24 * 60 * 60 * 1000)
          : undefined,
      });
    }

    // 6. Track analytics
    await this.analyticsGateway.trackSubscription({
      customerId: customerIdVo,
      planId: planIdVo,
      planName,
      price,
      interval: plan.interval,
      hasTrialPeriod: plan.hasTrialPeriod,
      timestamp: new Date(),
    });

    this.logger.log({ aggregateId }, `✅ Subscription orchestration completed for customer ${aggregateId}`);
  }
}


