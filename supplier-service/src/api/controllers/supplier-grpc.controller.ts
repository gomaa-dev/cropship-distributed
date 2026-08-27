import { Controller, UnauthorizedException } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserRole } from '@shared/domain/enums';
import { SupplierId } from '@shared/domain/value-object/supplier-id.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { CreateFarmerCommand } from '../../application/commands/create-farmer.command';
import { CreateWholesalerCommand } from '../../application/commands/create-wholesaler.command';
import { UpdateSupplierCommand } from '../../application/commands/update-supplier.command';
import { VerifySupplierCommand } from '../../application/commands/verify-supplier.command';
import { SupplierDtoMapper } from '../../application/mappers/supplier-dto.mapper';
import { SupplierQueryService } from '../../application/services/supplier-query.service';
import { CreateFarmerUseCase } from '../../application/use-cases/create-farmer.usecase';
import { CreateWholesalerUseCase } from '../../application/use-cases/create-wholesaler.usecase';
import { DeleteSupplierUseCase } from '../../application/use-cases/delete-supplier.usecase';
import { UpdateSupplierUseCase } from '../../application/use-cases/update-supplier.usecase';
import { VerifySupplierUseCase } from '../../application/use-cases/verify-supplier.usecase';
import {
  CreateFarmerRequestDto,
  CreateWholesalerRequestDto,
  SupplierListQueryDto,
  UpdateSupplierRequestDto,
  VerifySupplierRequestDto,
} from '@shared/dtos/supplier';

export interface SupplierIdPayload {
  id: string;
}

export interface SupplierDeletePayload {
  id: string;
  userId: string;
  userRole?: string;
}

export interface SupplierUserContextPayload {
  userId: string;
  userRole?: string;
}

@Controller()
export class SupplierGrpcController {
  constructor(
    private readonly createFarmerUseCase: CreateFarmerUseCase,
    private readonly createWholesalerUseCase: CreateWholesalerUseCase,
    private readonly verifySupplierUseCase: VerifySupplierUseCase,
    private readonly updateSupplierUseCase: UpdateSupplierUseCase,
    private readonly deleteSupplierUseCase: DeleteSupplierUseCase,
    private readonly supplierQueryService: SupplierQueryService,
  ) {}

  @GrpcMethod('SupplierService', 'SupplierCreateFarmer')
  async createFarmer(data: CreateFarmerRequestDto & SupplierUserContextPayload) {
    if (!data.userId) throw new UnauthorizedException('User ID required');

    const command: CreateFarmerCommand = {
      userId: data.userId,
      businessName: data.businessName,
      location: data.location,
      contactPhone: data.contactPhone,
      contactEmail: data.contactEmail,
      farmSize: data.farmSize,
      farmType: data.farmType,
      organicCertified: data.organicCertified,
      certifications: data.certifications,
      irrigationType: data.irrigationType,
      soilType: data.soilType,
    };

    const farmer = await this.createFarmerUseCase.execute(command);
    return SupplierDtoMapper.toResponse(farmer);
  }

  @GrpcMethod('SupplierService', 'SupplierCreateWholesaler')
  async createWholesaler(data: CreateWholesalerRequestDto & SupplierUserContextPayload) {
    if (!data.userId) throw new UnauthorizedException('User ID required');

    const command: CreateWholesalerCommand = {
      userId: data.userId,
      businessName: data.businessName,
      location: data.location,
      contactPhone: data.contactPhone,
      contactEmail: data.contactEmail,
      warehouseSize: data.warehouseSize,
      storageCapacity: data.storageCapacity,
      tradeLicense: data.tradeLicense,
      taxNumber: data.taxNumber,
      deliveryRadius: data.deliveryRadius,
      minOrderQuantity: data.minOrderQuantity,
      supplierCount: data.supplierCount,
    };

    const wholesaler = await this.createWholesalerUseCase.execute(command);
    return SupplierDtoMapper.toResponse(wholesaler);
  }

  @GrpcMethod('SupplierService', 'SupplierVerify')
  async verify(data: VerifySupplierRequestDto & SupplierIdPayload) {
    const command: VerifySupplierCommand = {
      supplierId: SupplierId.fromString(data.id),
      verified: data.verified,
      notes: data.notes,
    };

    await this.verifySupplierUseCase.execute(command);
    return { message: `Supplier verification ${data.verified ? 'confirmed' : 'revoked'}` };
  }

  @GrpcMethod('SupplierService', 'SupplierUpdate')
  async update(data: UpdateSupplierRequestDto & SupplierIdPayload & SupplierUserContextPayload) {
    if (!data.userId) throw new UnauthorizedException('User ID required');

    const isAdmin = data.userRole === UserRole.ADMIN || data.userRole === 'ADMIN';

    const command: UpdateSupplierCommand = {
      supplierId: SupplierId.fromString(data.id),
      currentUserId: UserId.fromString(data.userId),
      isAdmin,
      data: {
        businessName: data.businessName,
        location: data.location,
        contactPhone: data.contactPhone,
        contactEmail: data.contactEmail,
        farmSize: data.farmSize,
        farmType: data.farmType,
        organicCertified: data.organicCertified,
        certifications: data.certifications,
        irrigationType: data.irrigationType,
        soilType: data.soilType,
        warehouseSize: data.warehouseSize,
        storageCapacity: data.storageCapacity,
        tradeLicense: data.tradeLicense,
        taxNumber: data.taxNumber,
        deliveryRadius: data.deliveryRadius,
        minOrderQuantity: data.minOrderQuantity,
        supplierCount: data.supplierCount,
      },
    };

    await this.updateSupplierUseCase.execute(command);
    return { message: 'Supplier profile updated successfully' };
  }

  @GrpcMethod('SupplierService', 'SupplierFindById')
  async findById(data: SupplierIdPayload) {
    return this.supplierQueryService.getById(data.id);
  }

  @GrpcMethod('SupplierService', 'SupplierList')
  async list(data: SupplierListQueryDto) {
    return this.supplierQueryService.search({
      type: data.type,
      isVerified: data.isVerified,
      query: data.query,
      page: data.page,
      limit: data.limit,
      sortBy: data.sortBy,
      sortOrder: data.sortOrder,
    });
  }

  @GrpcMethod('SupplierService', 'SupplierDelete')
  async delete(data: SupplierDeletePayload) {
    if (!data.userId) throw new UnauthorizedException('User ID required');
    const isAdmin = data.userRole === UserRole.ADMIN || data.userRole === 'ADMIN';
    await this.deleteSupplierUseCase.execute(data.id, data.userId, isAdmin);
  }
}
