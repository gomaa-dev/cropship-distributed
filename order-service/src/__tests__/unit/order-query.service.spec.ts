import { Test, TestingModule } from '@nestjs/testing';
import { OrderQueryService } from '../../application/queries/order.query-service';
import { OrderQueryRepository } from '../../infrastructure/persistence/order-query.repository';
import { OrderStatus } from '../../domain/enums/order-status.enum';

describe('OrderQueryService', () => {
  let service: OrderQueryService;
  let repository: OrderQueryRepository;

  const mockRepository = {
    findByCustomerId: jest.fn().mockResolvedValue([[], 0]),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrderQueryService,
        {
          provide: OrderQueryRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<OrderQueryService>(OrderQueryService);
    repository = module.get<OrderQueryRepository>(OrderQueryRepository);
  });

  it('should pass status filter to repository', async () => {
    const query = {
      customerId: 'cust-1',
      status: OrderStatus.PENDING_CONFIRMATION,
      page: 1,
      limit: 10,
    };

    await service.findByCustomer(query);

    expect(repository.findByCustomerId).toHaveBeenCalledWith(
      query.customerId,
      0, // skip
      10, // limit
      query.status,
    );
  });
});
