import { DismissNotificationUseCase } from '@modules/notification/application/use-cases/dismiss-notification.use-case';
import { InAppNotification } from '@modules/notification/domain/models/in-app-notification.entity';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { DispatchId } from '@modules/notification/domain/models/value-objects/dispatch-id.vo';

describe('DismissNotificationUseCase (Behavioral)', () => {
  let useCase: DismissNotificationUseCase;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = {
      findById: jest.fn(),
      save: jest.fn(),
    };
    useCase = new DismissNotificationUseCase(mockRepo);
  });

  it('should successfully dismiss a notification', async () => {
    const userId = 'user-123';
    const notification = InAppNotification.create({
      userId: UserId.fromString(userId),
      dispatchId: DispatchId.create(),
      aggregateId: null,
      eventCode: 'TEST',
      category: 'Test',
      title: 'Title',
      body: 'Body',
      actionUrl: null,
    });

    mockRepo.findById.mockResolvedValue(notification);

    await useCase.execute(notification.id.value, userId);

    expect(notification.dismissedAt).not.toBeNull();
    expect(mockRepo.save).toHaveBeenCalledWith(notification);
  });

  it('should throw error if notification not found', async () => {
    mockRepo.findById.mockResolvedValue(null);
    await expect(useCase.execute('non-existent', 'user-123')).rejects.toThrow();
  });
});
