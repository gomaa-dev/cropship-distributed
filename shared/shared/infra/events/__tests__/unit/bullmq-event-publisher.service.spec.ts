import { Test, TestingModule } from '@nestjs/testing';
import { BullMqEventPublisher } from '../../bullmq-event-publisher.service';
import { getQueueToken } from '@nestjs/bullmq';
import { DomainEvent } from '../../../../domain/base/domain-event.base';
import { getQueuesForEvent } from '../../../../config/event-routing.config';

jest.mock('../../../../config/event-routing.config', () => ({
  getQueuesForEvent: jest.fn(),
}));

class TestEvent extends DomainEvent<{ foo: string }> {
  readonly eventName = 'TestEvent';
}

describe('BullMqEventPublisher', () => {
  let publisher: BullMqEventPublisher;
  let mockQueue: any;

  beforeEach(async () => {
    mockQueue = {
      add: jest.fn().mockResolvedValue({ id: 'job-id' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BullMqEventPublisher,
        {
          provide: getQueueToken('BullQueue_test-queue'), // Fixed queue token name
          useValue: mockQueue,
        },
      ],
    }).compile();

    publisher = module.get<BullMqEventPublisher>(BullMqEventPublisher);
    // Manually inject the queue map
    (publisher as any).queues = new Map([['test-queue', mockQueue]]);
  });

  it('should flatten event into job data', async () => {
    const payload = { foo: 'bar' };
    const event = new TestEvent('agg-id', payload, { userId: 'user-123' });
    
    (getQueuesForEvent as jest.Mock).mockReturnValue(['test-queue']);

    await publisher.publish(event);

    expect(mockQueue.add).toHaveBeenCalledWith(
      'TestEvent',
      expect.objectContaining({
        eventName: 'TestEvent',
        aggregateId: 'agg-id',
        userId: 'user-123',
        payload: { foo: 'bar' },
        eventId: expect.any(String),
        occurredAt: expect.any(String), // Match ISO string
      }),
      expect.any(Object),
    );
  });
});
