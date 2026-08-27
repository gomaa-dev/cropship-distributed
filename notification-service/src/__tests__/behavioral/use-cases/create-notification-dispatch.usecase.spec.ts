import { CreateNotificationDispatchUseCase } from '@modules/notification/application/use-cases/create-notification-dispatch.use-case';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { NotificationChannel, NotificationPriority } from '@shared/domain/enums';

describe('CreateNotificationDispatchUseCase (Behavioral)', () => {
  let useCase: CreateNotificationDispatchUseCase;
  let mockTemplateRepo: any;
  let mockDispatchRepo: any;
  let mockSettingsRepo: any;
  let mockProfileResolver: any;
  let mockHydrateUseCase: any;
  let mockChannelResolutionService: any;
  let mockPrisma: any;

  beforeEach(() => {
    mockTemplateRepo = { findByEventCode: jest.fn() };
    mockDispatchRepo = {
      findByIdempotencyKey: jest.fn(),
      save: jest.fn(),
      saveDeliveryAttempt: jest.fn(),
    };
    mockSettingsRepo = { findByUserId: jest.fn() };
    mockProfileResolver = { resolve: jest.fn() };
    mockHydrateUseCase = { execute: jest.fn() };
    mockChannelResolutionService = { routeToChannel: jest.fn() };
    mockPrisma = {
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
      mockPrisma,
    );
  });

  it('should successfully dispatch a notification via email', async () => {
    const userId = UserId.fromString('user-123');
    const command = {
      eventId: 'evt-123',
      aggregateId: 'ord-1',
      userId,
      eventCode: 'ORDER_CONFIRMED',
      payload: { orderId: 'ord-1' },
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
      channels: [NotificationChannel.EMAIL],
      priority: NotificationPriority.NORMAL,
      eventCode: 'ORDER_CONFIRMED',
    });
    mockProfileResolver.resolve.mockResolvedValue({
      userId: 'user-123',
      email: 'test@example.com',
      preferredLanguage: 'en',
    });
    mockHydrateUseCase.execute.mockResolvedValue({
      title: 'Order Confirmed',
      body: 'Your order ord-1 is confirmed',
    });
    mockSettingsRepo.findByUserId.mockResolvedValue(null);

    await useCase.execute(command);

    expect(mockDispatchRepo.save).toHaveBeenCalled();
    expect(mockChannelResolutionService.routeToChannel).toHaveBeenCalledWith(
      NotificationChannel.EMAIL,
      expect.any(Object),
      expect.any(Object),
      expect.any(Object),
      expect.any(Object),
      undefined,
    );
  });
});
