import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { Money } from '@shared/domain/value-object/money.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { AddressType, CustomerType, UserCountry } from '@shared/domain/enums';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ActiveSubscription } from './entities/active-subscription.entity';
import { CustomerAddress } from './entities/customer-address.entity';

import { CustomerAddressId } from './customer/value-objects/customer-address-id.vo';
import { CustomerCoordinates } from './customer/value-objects/customer-coordinates.vo';
import { LoyaltyPoints } from './customer/value-objects/loyality-points.vo';

import {
  AddressAddedEvent,
  AddressRemovedEvent,
  AddressUpdatedEvent,
  CustomerCreatedEvent,
  CustomerTypeChangedEvent,
  CustomerSubscriptionActivatedEvent,
  CustomerSubscriptionInitiatedEvent,
  CustomerUnsubscribedEvent,
  DefaultAddressChangedEvent,
  EarlyAccessGrantedEvent,
  LoyaltyPointsAwardedEvent,
  LoyaltyPointsRedeemedEvent,
  SubscriptionPastDueEvent,
  SubscriptionPlanChangedEvent,
  SubscriptionReactivatedEvent,
  SubscriptionRenewedEvent,
  TrialPeriodEndedEvent,
} from '../events/customer';
import {
  AddressNotFoundException,
  CannotRemoveDefaultAddressException,
  InsufficientLoyaltyPointsException,
  InvalidLoyaltyPointsAmountException,
  InvalidSubscriptionPlanIdException,
  MaxAddressesExceededException,
  MultipleDefaultAddressesException,
  NoActiveSubscriptionException,
  PlanAlreadyActiveException,
} from '../../domain/exceptions/customer.exceptions';
import { QuotaConfig } from './subscription-plan/value-objects/quota-limits.vo';

/**
 * Interface defining the internal state of the Customer.
 * This is used for both Creation and Rehydration.
 */
export interface CustomerProps {
  id: CustomerId;
  userId: UserId;
  gatewayCustomerId: string | null;
  paymentGateway: string | null;
  referralCode: string | null;
  type: CustomerType;
  loyaltyPoints: LoyaltyPoints;
  activeSubscription: ActiveSubscription | null;
  addresses: CustomerAddress[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
}

export class Customer extends BaseAggregateRoot<CustomerProps> {
  // Internal Map for O(1) address lookups
  private readonly _addressMap: Map<string, CustomerAddress>;

  /**
   * Private constructor using the unified _props object.
   * Prevents Duplicate Identifier errors and protects integrity.
   */
  private constructor(private readonly _props: CustomerProps) {
    super();
    // Initialize the lookup map from the props array
    this._addressMap = new Map(
      _props.addresses.map((addr: CustomerAddress) => [addr.id.toString(), addr]),
    );
    this.validateInvariants();
  }

  // ==================== SOFT DELETE ====================

  get isActive(): boolean {
    return this._props.deletedAt === null;
  }

  get isDeleted(): boolean {
    return this._props.deletedAt !== null;
  }

  softDelete(): void {
    if (this.isDeleted) {
      return;
    }
    this._props.deletedAt = new Date();
    this.touch();
  }

  // ==================== FACTORY ====================

  static create(userId: UserId, type: CustomerType = CustomerType.CONSUMER): Customer {
    const props: CustomerProps = {
      id: CustomerId.create(), // Generates a new unique UUID for the Customer table
      userId, // Links to the User table
      gatewayCustomerId: null,
      paymentGateway: process.env.DEFAULT_GATEWAY ?? 'paymob',
      referralCode: Customer.generateReferralCode(),
      type,
      loyaltyPoints: LoyaltyPoints.zero(),
      activeSubscription: null,
      addresses: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      version: 1,
    };

    const customer = new Customer(props);
    customer.addEvent(new CustomerCreatedEvent(customer.id.toString(), {}));
    return customer;
  }

  private static generateReferralCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static rehydrate(props: CustomerProps): Customer {
    const customer = new Customer(props);
    customer.hydrateVersion(props.version);
    return customer;
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    // Business rule: Cannot have more than one default address
    const defaultAddresses = this._props.addresses.filter((addr) => addr.isDefault);
    if (defaultAddresses.length > 1) {
      throw new MultipleDefaultAddressesException({ count: defaultAddresses.length });
    }

    // Business rule: Cannot have more than 10 addresses
    if (this._props.addresses.length > 10) {
      throw new MaxAddressesExceededException({ limit: 10, current: this._props.addresses.length });
    }
  }

  // ==================== SUBSCRIPTION COMMANDS ====================

  /**
   * INITIAL SUBSCRIPTION (from User action)
   * This triggers the CustomerSubscribedEvent
   */
  // Helper method to get price in cents as a bigint
  private getPriceInCents(price: Money | bigint): bigint {
    return typeof price === 'bigint' ? price : price.cents;
  }

  subscribeToPlan(planId: number, planName: string, price: Money | bigint, email: string): void {
    if (this._props.activeSubscription !== null) {
      throw new PlanAlreadyActiveException({
        currentPlanId: this._props.activeSubscription.planId.toString(),
        targetPlanId: planId,
      });
    }

    if (planId <= 0) {
      throw new InvalidSubscriptionPlanIdException({ planId });
    }

    // NOTE: We DON'T create the full subscription here yet
    // This just emits the event. The processor will call activateSubscription()
    this.touch();

    this.addEvent(
      new CustomerSubscriptionInitiatedEvent(this._props.id.toString(), {
        planId,
        planName,
        price: Number(this.getPriceInCents(price)),
        customerEmail: email,
      }),
    );
  }

  /**
   * ACTIVATE SUBSCRIPTION (from Processor/Application Service)
   * This is called AFTER the billing cycle is created in Stripe
   */
  activateSubscription(params: {
    planId: SubscriptionPlanId;
    planName: string;
    price: number; // Accept number for backward compatibility
    interval: string;
    benefits: ReadonlyArray<string>;
    quotaLimits: Record<string, any> | null;
    trialPeriodDays: number | null;
    hasEarlyAccess?: boolean;
  }): void {
    if (this._props.activeSubscription !== null) {
      throw new PlanAlreadyActiveException({
        planId: params.planId.toString(),
        planName: params.planName,
      });
    }

    // Create the subscription entity with all its data (including billing cycle)
    const newSubscription = ActiveSubscription.create({
      customerId: this._props.id.toString(),
      planId: params.planId,
      planName: params.planName,
      lockedInPrice: params.price,
      interval: params.interval,
      benefits: params.benefits,
      quotaLimits: params.quotaLimits,
      trialPeriodDays: params.trialPeriodDays,
    });

    this._props.activeSubscription = newSubscription;
    this.touch();

    this.addEvent(
      new CustomerSubscriptionActivatedEvent(this._props.id.toString(), {
        planId: params.planId.toString(),
        planName: params.planName,
        price: params.price,
        interval: params.interval,
        // Crucial for the Quota Service to initialize usage counters immediately
        quotaLimits: params.quotaLimits,
        // Allows Notification service to know if it should send "Trial Welcome" or "Paid Welcome"
        hasTrial: params.trialPeriodDays !== null && params.trialPeriodDays > 0,
        trialPeriodDays: params.trialPeriodDays,
        // Used by Access Control to know when the first billing cycle ends
        currentPeriodEnd: new Date(newSubscription.currentPeriodEnd),
      }),
    );

    if (params.hasEarlyAccess) {
      this.addEvent(
        new EarlyAccessGrantedEvent(this._props.id.toString(), {
          planName: params.planName,
        }),
      );
    }
  }

  /**
   * Set the billing cycle reference (Stripe subscription ID)
   */
  setBillingCycleReference(externalId: string): void {
    if (!this._props.activeSubscription) {
      throw new NoActiveSubscriptionException({ externalId });
    }

    this._props.activeSubscription.setBillingReference(externalId);
    this.touch();
  }

  /**
   * Renew subscription
   * useful also in case quota ended and user wants early renewal
   * Called after successful payment or when period ends
   */
  renewSubscription(): void {
    if (!this._props.activeSubscription) {
      throw new NoActiveSubscriptionException({ action: 'renew' });
    }

    this._props.activeSubscription.advanceBillingPeriod();
    this.touch();

    this.addEvent(
      new SubscriptionRenewedEvent(this._props.id.toString(), {
        planId: this._props.activeSubscription.planId.toString(),
        newEnd: new Date(this._props.activeSubscription.currentPeriodEnd),
      }),
    );
  }

  /**
   * Mark subscription as past due (payment failed)
   */
  markSubscriptionPastDue(): void {
    if (!this._props.activeSubscription) {
      throw new NoActiveSubscriptionException({ action: 'mark_past_due' });
    }

    this._props.activeSubscription.markPastDue();
    this.touch();

    this.addEvent(
      new SubscriptionPastDueEvent(this._props.id.toString(), {
        // Essential for the Billing Gateway to know which Stripe/PayPal ID to investigate
        billingReference: this._props.activeSubscription.billingCycleReference || '',
        // Essential for Notification services to personalize the email
        planName: this._props.activeSubscription.planName,
        // Essential for the UI/UX to show "Your access expires in X days"
        currentPeriodEnd: new Date(this._props.activeSubscription.currentPeriodEnd),
        // Helps analytics track the "Value at Risk"
        amount: this._props.activeSubscription.lockedInPrice.cents.toString(),
      }),
    );
  }

  /**
   * Reactivate subscription after payment retry succeeds
   * when a user pays a past_due invoice or resumes a paused subscription.
   */
  reactivateSubscription(): void {
    if (!this._props.activeSubscription) {
      throw new NoActiveSubscriptionException({ action: 'reactivate' });
    }

    this._props.activeSubscription.reactivate();
    this.touch();

    this.addEvent(
      new SubscriptionReactivatedEvent(this._props.id.toString(), {
        // For the Notification Service (Personalized Email)
        planName: this._props.activeSubscription.planName,
        // For the QuotaService (Knowing which limits to unlock)
        planId: this._props.activeSubscription.planId.toString(),
        // For the IAM/Auth Service (Determining when the next check is)
        currentPeriodEnd: this._props.activeSubscription.currentPeriodEnd,
        // For Analytics (Tracking the 'Recovery' value)
        amount: this._props.activeSubscription.lockedInPrice.cents.toString(),
        // Strategic: Why was it reactivated? (e.g., 'payment_success' or 'manual_admin')
        reason: 'payment_success',
      }),
    );
  }

  /**
   * End trial period (automatically called when trial expires)
   */
  endTrialPeriod(): void {
    if (!this._props.activeSubscription) {
      throw new NoActiveSubscriptionException({ action: 'end_trial' });
    }

    this._props.activeSubscription.endTrial();
    this.touch();

    this.addEvent(
      new TrialPeriodEndedEvent(this._props.id.toString(), {
        // For QuotaService: Usually signals a transition to 'restricted' or 'full'
        planId: this._props.activeSubscription.planId.toString(),
        // For BillingGateway: Does the system need to charge the card NOW?
        billingReference: this._props.activeSubscription.billingCycleReference || '',
        // For Analytics: To calculate "Trial-to-Paid" conversion rate
        wasConverted: this._props.activeSubscription.status === 'active',
        // For Notifications: "Your trial is over, hope you enjoyed Premium!"
        planName: this._props.activeSubscription.planName,
      }),
    );
  }

  /**
   * Cancel subscription
   */
  cancelSubscription(reason?: string): void {
    if (this._props.activeSubscription === null) {
      throw new NoActiveSubscriptionException({ action: 'cancel' });
    }

    this._props.activeSubscription.cancel(reason);
    this.touch();

    this.addEvent(
      new CustomerUnsubscribedEvent(this._props.id.toString(), {
        // Required for Billing Gateway to stop future recurring charges in Stripe/PayPal
        billingReference: this._props.activeSubscription.billingCycleReference || '',
        // Critical for Access Control: When should the user actually lose access?
        // Usually, they keep access until the end of the current paid month.
        accessExpiresAt: new Date(this._props.activeSubscription.currentPeriodEnd),
        // For Analytics: To calculate Churn Rate by Plan
        planId: this._props.activeSubscription.planId.toString(),
      }),
    );
  }

  /**
   * Change plan (upgrade/downgrade)
   */
  changeSubscriptionPlan(params: {
    newPlanId: SubscriptionPlanId;
    newPlanName: string;
    newPrice: Money; // Accept number for backward compatibility
    newInterval: string;
    newBenefits: ReadonlyArray<string>;
    newQuotaLimits: QuotaConfig | null;
  }): void {
    if (!this._props.activeSubscription) {
      throw new NoActiveSubscriptionException({ action: 'change_plan' });
    }

    const currentPlanId = this._props.activeSubscription.planId;
    if (params.newPlanId.equals(currentPlanId)) {
      throw new PlanAlreadyActiveException({ planId: params.newPlanId.toString() });
    }

    this._props.activeSubscription.changePlan({
      planId: params.newPlanId,
      planName: params.newPlanName,
      lockedInPrice: params.newPrice,
      interval: params.newInterval,
      benefits: params.newBenefits,
      quotaLimits: params.newQuotaLimits,
    });

    this.touch();

    this.addEvent(
      new SubscriptionPlanChangedEvent(this._props.id.toString(), {
        // For Billing: To calculate pro-rata credit/charges in Stripe
        billingReference: this._props.activeSubscription.billingCycleReference || '',
        // The "From/To" for Analytics & Revenue tracking
        oldPlanId: currentPlanId.toString(),
        newPlanId: params.newPlanId.toString(),
        newPlanName: params.newPlanName,
        // Financial data for the billing gateway
        newPrice: params.newPrice.cents.toString(),
        newInterval: params.newInterval,
        // For the Quota Service: To trigger immediate limit updates
        newQuotaLimits: params.newQuotaLimits ?? null,
        // Timing is everything for pro-rating
        currentPeriodEnd: this._props.activeSubscription.currentPeriodEnd,
      }),
    );
  }

  changeType(newType: CustomerType): void {
    const oldType = this._props.type;
    if (oldType === newType) {
      return;
    }
    this._props.type = newType;
    this.touch();

    this.addEvent(
      new CustomerTypeChangedEvent(this._props.id.toString(), {
        oldType,
        newType,
      }),
    );
  }

  // ==================== LOYALTY POINTS COMMANDS ====================

  awardLoyaltyPoints(points: number, reason: string, orderId?: string): void {
    if (points <= 0) {
      throw new InvalidLoyaltyPointsAmountException({ points, action: 'award' });
    }

    this._props.loyaltyPoints = this._props.loyaltyPoints.add(points);
    this.touch();

    this.addEvent(
      new LoyaltyPointsAwardedEvent(this._props.id.toString(), {
        points,
        reason,
        orderId,
        balanceAfter: this._props.loyaltyPoints.points,
      }),
    );
  }

  redeemLoyaltyPoints(points: number, reason: string): void {
    if (points <= 0) {
      throw new InvalidLoyaltyPointsAmountException({ points, action: 'redeem' });
    }

    if (!this._props.loyaltyPoints.canRedeem(points)) {
      throw new InsufficientLoyaltyPointsException({
        available: this._props.loyaltyPoints.points,
        required: points,
      });
    }

    this._props.loyaltyPoints = this._props.loyaltyPoints.subtract(points);
    this.touch();

    this.addEvent(
      new LoyaltyPointsRedeemedEvent(this._props.id.toString(), {
        pointsRedeemed: points,
        reason: reason,
        remainingBalance: this._props.loyaltyPoints.points,
        estimatedValueCents: this._props.loyaltyPoints.calculateValueCents(points),
      }),
    );
  }

  // ==================== ADDRESS COMMANDS ====================

  addAddress(command: {
    customerId: CustomerId;
    type: AddressType;
    label?: string;
    street: string;
    buildingNo?: string;
    floor?: string;
    landmark?: string;
    notes?: string;
    city: string;
    state?: string;
    country: UserCountry;
    postalCode?: string;
    latitude?: number;
    longitude?: number;
  }): CustomerAddressId {
    if (this._props.addresses.length >= 10) {
      throw new MaxAddressesExceededException({ limit: 10, current: this._props.addresses.length });
    }

    const address = CustomerAddress.create(command);
    this._props.addresses.push(address);
    this._addressMap.set(address.id.toString(), address);

    if (this._props.addresses.length === 1) {
      address.setAsDefault();
    }

    this.touch();

    this.addEvent(
      new AddressAddedEvent(this._props.id.toString(), {
        addressId: address.id.toString(),
        type: command.type.toString(),
        fullAddress: {
          street: command.street,
          buildingNo: command.buildingNo || '',
          floor: command.floor,
          landmark: command.landmark,
          city: command.city,
          country: command.country.toString(),
          postalCode: command.postalCode || undefined,
        },
      }),
    );

    return address.id;
  }

  removeAddress(addressId: CustomerAddressId): void {
    const address = this.getAddressOrFail(addressId);

    if (address.isDefault && this._props.addresses.length > 1) {
      throw new CannotRemoveDefaultAddressException({ addressId: addressId.toString() });
    }

    this._props.addresses = this._props.addresses.filter((addr) => !addr.id.equals(addressId));
    this._addressMap.delete(addressId.toString());
    this.touch();

    this.addEvent(
      new AddressRemovedEvent(this._props.id.toString(), {
        addressId: addressId.toString(),
      }),
    );
  }

  updateAddress(
    addressId: CustomerAddressId,
    command: {
      type?: AddressType;
      label?: string | null;
      street?: string;
      buildingNo?: string | null;
      floor?: string | null;
      landmark?: string | null;
      notes?: string | null;
      city?: string;
      state?: string | null;
      country?: UserCountry;
      postalCode?: string | null;
      latitude?: number | null;
      longitude?: number | null;
    },
  ): void {
    const address = this.getAddressOrFail(addressId);
    address.update(command);
    this.touch();

    this.addEvent(
      new AddressUpdatedEvent(this._props.id.toString(), {
        addressId: address.id.toString(),
        type: address.type.toString(),
        fullAddress: {
          street: address.street,
          buildingNo: address.buildingNo || '',
          floor: address.floor || undefined,
          landmark: address.landmark || undefined,
          city: address.city,
          country: address.country.toString(),
          postalCode: address.postalCode || undefined,
        },
      }),
    );
  }

  setDefaultAddress(addressId: CustomerAddressId): void {
    const newDefaultAddress = this.getAddressOrFail(addressId);

    this._props.addresses.forEach((addr) => {
      if (addr.isDefault) {
        addr.unsetDefault();
      }
    });

    newDefaultAddress.setAsDefault();
    this.touch();

    this.addEvent(
      new DefaultAddressChangedEvent(this._props.id.toString(), {
        newDefaultAddressId: addressId.toString(),
        country: newDefaultAddress.country.toString(),
        postalCode: newDefaultAddress.postalCode || undefined,
      }),
    );
  }

  // ==================== QUERIES ====================
  override get id(): CustomerId {
    return this._props.id;
  }

  get userId(): UserId {
    return this._props.userId;
  }

  get gatewayCustomerId(): string | null {
    return this._props.gatewayCustomerId;
  }

  get paymentGateway(): string | null {
    return this._props.paymentGateway;
  }

  get referralCode(): string | null {
    return this._props.referralCode;
  }

  updateGatewayId(gateway: string, gatewayCustomerId: string): void {
    this._props.paymentGateway = gateway;
    this._props.gatewayCustomerId = gatewayCustomerId;
    this.touch();
  }

  get type(): CustomerType {
    return this._props.type;
  }

  get loyaltyPoints(): LoyaltyPoints {
    return this._props.loyaltyPoints;
  }

  get addresses(): ReadonlyArray<CustomerAddress> {
    // We return the array from props, but it's protected by ReadonlyArray
    return this._props.addresses;
  }

  get defaultAddress(): CustomerAddress | null {
    return this._props.addresses.find((addr) => addr.isDefault) || null;
  }

  get hasDefaultAddress(): boolean {
    return this.defaultAddress !== null;
  }

  get hasAddresses(): boolean {
    return this._props.addresses.length > 0;
  }

  // ==================== QUERIES (METHODS) ====================

  getAddressById(addressId: CustomerAddressId): CustomerAddress | null {
    return this._addressMap.get(addressId.toString()) || null;
  }

  getAddressesByType(type: AddressType): CustomerAddress[] {
    return this._props.addresses.filter((addr) => addr.type === type);
  }

  // ==================== SUBSCRIPTION QUERIES ====================

  get hasSubscription(): boolean {
    return this._props.activeSubscription !== null && this._props.activeSubscription.isActive;
  }

  get activeSubscription(): ActiveSubscription | null {
    return this._props.activeSubscription;
  }

  hasQuotaLimit(limitKey: string): boolean {
    return this._props.activeSubscription?.hasQuotaLimit(limitKey) || false;
  }

  getQuotaLimit(limitKey: string): number | boolean | string | null {
    return this._props.activeSubscription?.getQuotaLimit(limitKey) || null;
  }

  hasBenefit(benefit: string): boolean {
    return this._props.activeSubscription?.hasBenefit(benefit) || false;
  }

  canUseFeature(featureKey: string): boolean {
    if (!this._props.activeSubscription) {
      return false;
    }
    return this._props.activeSubscription.hasQuotaLimit(featureKey);
  }

  /**
   * Check if subscription billing period has ended
   * Used by QuotaService to determine when to reset quotas
   */
  get shouldResetSubscriptionQuotas(): boolean {
    if (!this._props.activeSubscription) {
      return false;
    }
    return this._props.activeSubscription.shouldResetQuotas();
  }

  /**
   * Get current billing period end date
   * Used for UI display and quota expiration
   */
  get currentPeriodEnd(): Date | null {
    return this._props.activeSubscription?.currentPeriodEnd || null;
  }

  /**
   * Get days until next renewal
   * Used for UI display
   */
  get daysUntilRenewal(): number | null {
    if (!this._props.activeSubscription) {
      return null;
    }
    return this._props.activeSubscription.daysUntilRenewal;
  }

  /**
   * Check if subscription is in trial period
   */
  get isInTrialPeriod(): boolean {
    return this._props.activeSubscription?.isTrialing || false;
  }

  /**
   * Get days remaining in trial
   */
  get daysRemainingInTrial(): number | null {
    return this._props.activeSubscription?.daysRemainingInTrial || null;
  }

  // Get the current subscription price in cents (for Stripe)
  get subscriptionPriceInCents(): bigint | null {
    return this._props.activeSubscription
      ? this._props.activeSubscription.lockedInPrice.cents
      : null;
  }

  // Get the current subscription price as Money
  get subscriptionPrice(): Money | null {
    return this._props.activeSubscription ? this._props.activeSubscription.lockedInPrice : null;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  get deletedAt(): Date | null {
    return this._props.deletedAt;
  }

  // ==================== BUSINESS RULES ====================

  canPlaceOrder(): { eligible: boolean; reasons: string[] } {
    const reasons: string[] = [];

    if (!this.hasDefaultAddress) {
      reasons.push('No default delivery address set');
    }

    if (!this.hasSubscription) {
      reasons.push('Active subscription required to place orders');
    }

    if (this._props.activeSubscription?.isPastDue) {
      reasons.push('Subscription payment is past due');
    }

    return {
      eligible: reasons.length === 0,
      reasons,
    };
  }

  calculateLoyaltyPointsForOrder(orderAmount: number): number {
    // Business rule: 1 point per $10 spent
    const basePoints = Math.floor(orderAmount / 10);

    // Bonus for subscription members
    if (this.hasSubscription) {
      return Math.floor(basePoints * 1.5); // 50% bonus
    }

    return basePoints;
  }

  canRedeemPoints(points: number): boolean {
    return this._props.loyaltyPoints.canRedeem(points);
  }

  findNearestAddress(targetCoordinates: CustomerCoordinates): CustomerAddress | null {
    const addressesWithCoords = this._props.addresses.filter((addr) => addr.hasCoordinates);

    if (addressesWithCoords.length === 0) {
      return null;
    }

    let nearest: CustomerAddress | null = null;
    let minDistance = Infinity;

    for (const address of addressesWithCoords) {
      const coords = address.coordinates;
      if (coords) {
        const distance = targetCoordinates.distanceTo(coords);
        if (distance < minDistance) {
          minDistance = distance;
          nearest = address;
        }
      }
    }

    return nearest;
  }

  // ==================== PRIVATE HELPERS ====================

  private getAddressOrFail(addressId: CustomerAddressId): CustomerAddress {
    const address = this._addressMap.get(addressId.toString());
    if (!address) {
      throw new AddressNotFoundException({ addressId: addressId.toString() });
    }
    return address;
  }

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  toObject(): CustomerProps {
    return { ...this._props };
  }

  public getOriginalState(): CustomerProps {
    return {
      ...this._props,
      addresses: [...this._props.addresses],
    };
  }
}


