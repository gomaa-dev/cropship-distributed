import { CreateNotificationDispatchUseCase } from '@modules/notification/application/use-cases/create-notification-dispatch.use-case';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { NotificationChannel, NotificationPriority } from '@shared/domain/enums';

describe('CreateNotificationDispatchUseCase (Action URL)', () => {
  let useCase: CreateNotificationDispatchUseCase;
  let mockTemplateRepo: any;
  let mockDispatchRepo: any;
  let mockSettingsRepo: any;
  let mockProfileResolver: any;
  let mockHydrateUseCase: any;
  let mockChannelResolutionService: any;
  let mockInAppRepo: any;

  beforeEach(() => {
    mockTemplateRepo = { findByEventCode: jest.fn() };
    mockDispatchRepo = {
      findByIdempotencyKey: jest.fn(),
      save: jest.fn(),
      findAttemptByChannel: jest.fn(),
    };
    mockInAppRepo = { save: jest.fn() };
    mockSettingsRepo = { findByUserId: jest.fn() };
    mockProfileResolver = { resolve: jest.fn() };
    mockHydrateUseCase = { execute: jest.fn() };
    mockChannelResolutionService = { routeToChannel: jest.fn() };
    const mockPrisma = {
      orderEntity: {
        findUnique: jest.fn().mockResolvedValue({ orderNumber: 'ORD-12345' }),
      },
    };

    useCase = new CreateNotificationDispatchUseCase(
      mockTemplateRepo,
      mockDispatchRepo,
      mockSettingsRepo,
      mockProfileResolver,
      mockHydrateUseCase,
      mockChannelResolutionService,
      mockPrisma as any,
      mockInAppRepo,
    );
  });

  it('should prioritize pathUrl from payload for actionUrl', async () => {
    const userId = UserId.fromString('user-123');
    const command = {
      eventId: 'evt-123',
      aggregateId: 'ord-1',
      userId,
      eventCode: 'ORDER_CONFIRMED',
      payload: { orderId: 'ord-1', pathUrl: '/custom/path' },
      correlationId: 'corr-1',
    };

    mockDispatchRepo.findByIdempotencyKey.mockResolvedValue(null);
    mockTemplateRepo.findByEventCode.mockResolvedValue({
      id: { value: 'temp-1' },
      isActive: true,
      getTranslation: jest.fn().mockReturnValue({
        title: 'Order Confirmed',
        body: 'Your order {{orderId}} is confirmed',
      }),
      channels: [NotificationChannel.IN_APP],
      priority: NotificationPriority.NORMAL,
      eventCode: 'ORDER_CONFIRMED',
      actionUrlPattern: '/orders/{{orderId}}',
      category: 'ORDERS',
    });
    mockProfileResolver.resolve.mockResolvedValue({
      userId: 'user-123',
      preferredLanguage: 'en',
    });
    mockHydrateUseCase.execute.mockResolvedValue({
      title: 'Order Confirmed',
      body: 'Your order ord-1 is confirmed',
      actionUrl: '/orders/ord-1',
    });
    mockSettingsRepo.findByUserId.mockResolvedValue(null);

    await useCase.execute(command);

    // Verify InAppNotification was created with the pathUrl from payload
    expect(mockInAppRepo.save).toHaveBeenCalledWith(expect.objectContaining({
      _props: expect.objectContaining({
        actionUrl: '/custom/path',
      })
    }));
  });

  it('should use hydrated actionUrl from template pattern if payload does not have pathUrl', async () => {
    const userId = UserId.fromString('user-123');
    const command = {
      eventId: 'evt-124',
      aggregateId: 'ord-1',
      userId,
      eventCode: 'ORDER_CONFIRMED',
      payload: { orderId: 'ord-1' },
      correlationId: 'corr-2',
    };

    mockDispatchRepo.findByIdempotencyKey.mockResolvedValue(null);
    mockTemplateRepo.findByEventCode.mockResolvedValue({
      id: { value: 'temp-1' },
      isActive: true,
      getTranslation: jest.fn().mockReturnValue({
        title: 'Order Confirmed',
        body: 'Your order {{orderId}} is confirmed',
      }),
      channels: [NotificationChannel.IN_APP],
      priority: NotificationPriority.NORMAL,
      eventCode: 'ORDER_CONFIRMED',
      actionUrlPattern: '/orders/{{orderId}}',
      category: 'ORDERS',
    });
    mockProfileResolver.resolve.mockResolvedValue({
      userId: 'user-123',
      preferredLanguage: 'en',
    });
    mockHydrateUseCase.execute.mockResolvedValue({
      title: 'Order Confirmed',
      body: 'Your order ord-1 is confirmed',
      actionUrl: '/orders/ord-1',
    });
    mockSettingsRepo.findByUserId.mockResolvedValue(null);

    await useCase.execute(command);

    // Verify InAppNotification was created with the hydrated actionUrl
    expect(mockInAppRepo.save).toHaveBeenCalledWith(expect.objectContaining({
      _props: expect.objectContaining({
        actionUrl: '/orders/ord-1',
      })
    }));
  });

  it('should pass actionUrl to external channels like PUSH', async () => {
    const userId = UserId.fromString('user-123');
    const command = {
      eventId: 'evt-125',
      aggregateId: 'ord-1',
      userId,
      eventCode: 'ORDER_CONFIRMED',
      payload: { orderId: 'ord-1', pathUrl: '/orders/ord-1' },
      correlationId: 'corr-3',
    };

    mockDispatchRepo.findByIdempotencyKey.mockResolvedValue(null);
    mockTemplateRepo.findByEventCode.mockResolvedValue({
      id: { value: 'temp-1' },
      isActive: true,
      getTranslation: jest.fn().mockReturnValue({
        title: 'Order Confirmed',
        body: 'Your order {{orderId}} is confirmed',
      }),
      channels: [NotificationChannel.PUSH],
      priority: NotificationPriority.NORMAL,
      eventCode: 'ORDER_CONFIRMED',
    });
    mockProfileResolver.resolve.mockResolvedValue({
      userId: 'user-123',
      email: 'test@example.com',
      deviceTokens: ['token-1'],
      preferredLanguage: 'en',
    });
    mockHydrateUseCase.execute.mockResolvedValue({
      title: 'Order Confirmed',
      body: 'Your order ord-1 is confirmed',
    });
    mockSettingsRepo.findByUserId.mockResolvedValue(null);

    await useCase.execute(command);

    expect(mockChannelResolutionService.routeToChannel).toHaveBeenCalledWith(
      NotificationChannel.EMAIL,
      expect.any(Object),
      expect.objectContaining({ actionUrl: '/custom/path' }),
      expect.any(Object),
      expect.any(Object),
      undefined,
    );
  });

  it('should enrich payload with orderId from aggregateId if missing when category is ORDERS', async () => {
    const userId = UserId.fromString('user-123');
    const command = {
      eventId: 'evt-126',
      aggregateId: 'ord-999',
      userId,
      eventCode: 'ORDER_CONFIRMED',
      payload: {}, // missing orderId!
      correlationId: 'corr-4',
    };

    mockDispatchRepo.findByIdempotencyKey.mockResolvedValue(null);
    mockTemplateRepo.findByEventCode.mockResolvedValue({
      id: { value: 'temp-1' },
      isActive: true,
      getTranslation: jest.fn().mockReturnValue({
        title: 'Order Confirmed',
        body: 'Your order is confirmed',
      }),
      channels: [NotificationChannel.IN_APP],
      priority: NotificationPriority.NORMAL,
      eventCode: 'ORDER_CONFIRMED',
      actionUrlPattern: '/orders/{{orderId}}',
      category: 'ORDERS',
    });
    mockProfileResolver.resolve.mockResolvedValue({
      userId: 'user-123',
      preferredLanguage: 'en',
    });
    mockHydrateUseCase.execute.mockImplementation(async (input: any) => {
      return {
        title: 'Order Confirmed',
        body: 'Your order is confirmed',
        actionUrl: `/orders/${input.context.orderId}`,
      };
    });
    mockSettingsRepo.findByUserId.mockResolvedValue(null);

    await useCase.execute(command);

    // Verify the saved NotificationDispatch aggregate has the enriched payload
    expect(mockDispatchRepo.save).toHaveBeenCalledWith(expect.objectContaining({
      eventPayload: expect.objectContaining({
        orderId: 'ord-999',
      })
    }));

    // Verify InAppNotification was created with the hydrated actionUrl including ord-999
    expect(mockInAppRepo.save).toHaveBeenCalledWith(expect.objectContaining({
      _props: expect.objectContaining({
        actionUrl: '/orders/ord-999',
      })
    }));
  });
});
