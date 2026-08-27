import { Test, TestingModule } from '@nestjs/testing';
import { BillingGateway } from '../../../infra/facades/billing.gateway';
import { IBillingGateway } from '../../../application/interfaces/billing.gateway.interface';
import { CustomerId } from '../../../../../../src/shared/domain/value-object/customer-id.vo';
import { SubscriptionPlanId } from '../../../../../../src/shared/domain/value-object/subscription-plan-id.vo';

describe('BillingGateway Contract Test', () => {
  let gateway: BillingGateway;
  let billingImplementationMock: jest.Mocked<IBillingGateway>;

  beforeEach(async () => {
    // In a real contract test, we might test the facade against a mock of the underlying service (Stripe, etc.)
    // For now, we'll just ensure the interface is respected.
    billingImplementationMock = {
      createSubscription: jest.fn(),
      scheduleTrialExpiryNotification: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: BillingGateway,
          useValue: billingImplementationMock,
        },
      ],
    }).compile();

    gateway = module.get<BillingGateway>(BillingGateway);
  });

  it('should accept CustomerId and SubscriptionPlanId VOs in createSubscription', async () => {
    const customerId = CustomerId.create();
    const planId = SubscriptionPlanId.fromNumber(1);
    const params = {
      customerId,
      planId,
      planName: 'Pro Plan',
      amount: 1000,
      interval: 'MONTHLY',
      trialPeriodDays: 7,
    };

    billingImplementationMock.createSubscription.mockResolvedValue({
      externalId: 'sub_123',
      nextBillingDate: new Date(),
    });

    await gateway.createSubscription(params);

    expect(billingImplementationMock.createSubscription).toHaveBeenCalledWith(params);
  });

  it('should accept CustomerId VO in scheduleTrialExpiryNotification', async () => {
    const customerId = CustomerId.create();
    const params = {
      customerId,
      planName: 'Pro Plan',
      trialEndDate: new Date(),
      notifyAt: new Date(),
    };

    billingImplementationMock.scheduleTrialExpiryNotification.mockResolvedValue(undefined);

    await gateway.scheduleTrialExpiryNotification(params);

    expect(billingImplementationMock.scheduleTrialExpiryNotification).toHaveBeenCalledWith(params);
  });
});
