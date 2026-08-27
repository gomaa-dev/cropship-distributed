import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticsGateway } from '../../../infra/facades/analytics.gateway';
import { IAnalyticsGateway } from '../../../application/interfaces/analytics.gateway.interface';
import { CustomerId } from '../../../../../../src/shared/domain/value-object/customer-id.vo';
import { SubscriptionPlanId } from '../../../../../../src/shared/domain/value-object/subscription-plan-id.vo';

describe('AnalyticsGateway Contract Test', () => {
  let gateway: AnalyticsGateway;
  let analyticsImplementationMock: jest.Mocked<IAnalyticsGateway>;

  beforeEach(async () => {
    analyticsImplementationMock = {
      trackSubscription: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: AnalyticsGateway,
          useValue: analyticsImplementationMock,
        },
      ],
    }).compile();

    gateway = module.get<AnalyticsGateway>(AnalyticsGateway);
  });

  it('should accept CustomerId and SubscriptionPlanId VOs in trackSubscription', async () => {
    const customerId = CustomerId.create();
    const planId = SubscriptionPlanId.fromNumber(1);
    const params = {
      customerId,
      planId,
      planName: 'Pro Plan',
      price: 1000,
      interval: 'MONTHLY',
      hasTrialPeriod: true,
      timestamp: new Date(),
    };

    analyticsImplementationMock.trackSubscription.mockResolvedValue(undefined);

    await gateway.trackSubscription(params);

    expect(analyticsImplementationMock.trackSubscription).toHaveBeenCalledWith(params);
  });
});
