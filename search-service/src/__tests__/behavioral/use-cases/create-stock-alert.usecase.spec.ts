import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { CreateStockAlertUseCase } from '../../../application/use-cases/create-stock-alert.usecase';
import { MaxStockAlertsExceededException, ProductInStockException } from '../../../domain/exceptions/search.exceptions';
import { StockAlertRepository } from '../../../infra/repos/stock-alert.repository';

describe('CreateStockAlertUseCase Behavioral', () => {
  let useCase: CreateStockAlertUseCase;
  let repository: jest.Mocked<StockAlertRepository>;
  let prisma: any;

  beforeEach(async () => {
    repository = {
      countByCustomerId: jest.fn(),
      save: jest.fn(),
    } as any;
    prisma = {
      productEntity: {
        findUnique: jest.fn(),
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateStockAlertUseCase,
        { provide: 'IStockAlertRepository', useValue: repository },
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    useCase = module.get<CreateStockAlertUseCase>(CreateStockAlertUseCase);
  });

  it('should create a stock alert successfully', async () => {
    const dto = { productId: 'p-1' };
    const customerId = 'c-1';

    prisma.productEntity.findUnique.mockResolvedValue({ id: 'p-1', currentStock: 0 } as any);
    repository.countByCustomerId.mockResolvedValue(0);

    const result = await useCase.execute(dto, customerId);

    expect(result.productId).toBe('p-1');
    expect(repository.save).toHaveBeenCalled();
  });

  it('should throw exception if product is in stock', async () => {
    const dto = { productId: 'p-1' };
    prisma.productEntity.findUnique.mockResolvedValue({ id: 'p-1', currentStock: 5 } as any);

    await expect(useCase.execute(dto, 'c-1')).rejects.toThrow(ProductInStockException);
  });

  it('should throw exception if max limit reached', async () => {
    const dto = { productId: 'p-1' };
    prisma.productEntity.findUnique.mockResolvedValue({ id: 'p-1', currentStock: 0 } as any);
    repository.countByCustomerId.mockResolvedValue(20);

    await expect(useCase.execute(dto, 'c-1')).rejects.toThrow(MaxStockAlertsExceededException);
  });
});
