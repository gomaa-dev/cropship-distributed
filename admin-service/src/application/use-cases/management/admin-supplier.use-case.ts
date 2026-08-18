import { Injectable, Inject } from '@nestjs/common';
import { IAdminSupplierGateway } from '../../contracts/admin-supplier.gateway.interface';

@Injectable()
export class AdminSupplierUseCase {
  constructor(
    @Inject(IAdminSupplierGateway)
    private readonly supplierGateway: IAdminSupplierGateway,
  ) {}

  async verifySupplier(supplierId: string, notes?: string): Promise<void> {
    await this.supplierGateway.verifySupplier({
      supplierId,
      verified: true,
      notes: notes ?? 'Verified by admin',
    });
  }

  async suspendSupplier(supplierId: string, actorId: string): Promise<void> {
    await this.supplierGateway.deleteSupplier(supplierId, actorId);
  }
}


