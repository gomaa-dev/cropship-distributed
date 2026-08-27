import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { VerifySupplierDto } from '@shared/dtos/admin/admin-user.dtos';
import { AdminSupplierUseCase } from '../../application/use-cases/management/admin-supplier.use-case';

export interface SuspendSupplierPayload {
  supplierId: string;
  reason: string;
  adminUserId?: string;
}

@Controller()
export class AdminSupplierGrpcController {
  constructor(
    private readonly adminSupplierUseCase: AdminSupplierUseCase,
  ) {}

  @GrpcMethod('AdminService', 'AdminSupplierVerifySupplier')
  async verifySupplier(data: VerifySupplierDto) {
    await this.adminSupplierUseCase.verifySupplier(data.supplierId, data.notes);
    return { success: true, message: 'Supplier verified' };
  }

  @GrpcMethod('AdminService', 'AdminSupplierSuspendSupplier')
  async suspendSupplier(data: SuspendSupplierPayload) {
    const adminUserId = data.adminUserId || 'system';
    await this.adminSupplierUseCase.suspendSupplier(data.supplierId, adminUserId);
    return { success: true, message: 'Supplier suspended' };
  }
}
