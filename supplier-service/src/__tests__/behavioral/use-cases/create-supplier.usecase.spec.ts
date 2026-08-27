import { CreateSupplierUseCase } from '@modules/supplier/application/use-cases/create-supplier.usecase';
import { SupplierType } from '@shared/domain/enums/prisma-enums';

describe('CreateSupplierUseCase (Behavioral)', () => {
  let useCase: CreateSupplierUseCase;
  let mockCreateFarmer: any;
  let mockCreateWholesaler: any;

  beforeEach(() => {
    mockCreateFarmer = { execute: jest.fn() };
    mockCreateWholesaler = { execute: jest.fn() };
    useCase = new CreateSupplierUseCase(mockCreateFarmer, mockCreateWholesaler);
  });

  it('should delegate to CreateFarmerUseCase when type is FARMER', async () => {
    const command = { type: SupplierType.FARMER, name: 'Farmer Joe' };
    await useCase.execute(command as any);
    expect(mockCreateFarmer.execute).toHaveBeenCalledWith(command);
  });

  it('should delegate to CreateWholesalerUseCase when type is WHOLESALER', async () => {
    const command = { type: SupplierType.WHOLESALER, name: 'Big Wholesaler' };
    await useCase.execute(command as any);
    expect(mockCreateWholesaler.execute).toHaveBeenCalledWith(command);
  });
});
