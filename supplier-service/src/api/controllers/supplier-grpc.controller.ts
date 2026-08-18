// @ts-nocheck
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateSupplierUseCase, UpdateSupplierUseCase, VerifySupplierUseCase, DeleteSupplierUseCase } from '../../application/use-cases/supplier.use-cases';
import { SupplierQueryService } from '../../application/queries/supplier-query.service';

@Controller()
export class SupplierGrpcController {
  constructor(
    private createSupplierUseCase: CreateSupplierUseCase,
    private updateSupplierUseCase: UpdateSupplierUseCase,
    private verifySupplierUseCase: VerifySupplierUseCase,
    private deleteSupplierUseCase: DeleteSupplierUseCase,
    private supplierQueryService: SupplierQueryService,
  ) {}

  @GrpcMethod('SupplierService', 'CreateSupplier')
  async createSupplier(data: any) {
    return this.createSupplierUseCase.execute(data);
  }

  @GrpcMethod('SupplierService', 'GetSupplier')
  async getSupplier(data: any) {
    return this.supplierQueryService.getSupplier(data.id);
  }

  @GrpcMethod('SupplierService', 'UpdateSupplier')
  async updateSupplier(data: any) {
    return this.updateSupplierUseCase.execute(data);
  }

  @GrpcMethod('SupplierService', 'VerifySupplier')
  async verifySupplier(data: any) {
    return this.verifySupplierUseCase.execute(data);
  }

  @GrpcMethod('SupplierService', 'DeleteSupplier')
  async deleteSupplier(data: any) {
    return this.deleteSupplierUseCase.execute(data);
  }
}
