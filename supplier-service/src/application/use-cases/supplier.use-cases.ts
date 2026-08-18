import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ISupplierRepository } from '../../domain/contracts/supplier.repository.interface';
import { SUPPLIER_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { Supplier } from '../../domain/aggregates/supplier.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateSupplierUseCase {
  constructor(
    @Inject(SUPPLIER_REPO_TOKEN) private readonly repo: ISupplierRepository,
  ) {}

  async execute(dto: { userId: string; type: 'FARMER' | 'WHOLESALER'; businessName: string; location: string; contactPhone: string; contactEmail: string }) {
    const supplier = new Supplier({
      id: uuidv4(),
      userId: dto.userId,
      type: dto.type,
      businessName: dto.businessName,
      location: dto.location,
      contactPhone: dto.contactPhone,
      contactEmail: dto.contactEmail,
      isVerified: false,
      rating: 0,
      totalProducts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      farmer: null,
      wholesaler: null,
    });
    await this.repo.save(supplier);
    return supplier;
  }
}

@Injectable()
export class CreateFarmerUseCase {
  constructor(
    @Inject(SUPPLIER_REPO_TOKEN) private readonly repo: ISupplierRepository,
  ) {}

  async execute(dto: { userId: string; businessName: string; location: string; contactPhone: string; contactEmail: string; farmSizeHectares?: number }) {
    const supplier = new Supplier({
      id: uuidv4(),
      userId: dto.userId,
      type: 'FARMER',
      businessName: dto.businessName,
      location: dto.location,
      contactPhone: dto.contactPhone,
      contactEmail: dto.contactEmail,
      isVerified: false,
      rating: 0,
      totalProducts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      farmer: { id: uuidv4(), farmSizeHectares: dto.farmSizeHectares || 10 } as any,
      wholesaler: null,
    });
    await this.repo.save(supplier);
    return supplier;
  }
}

@Injectable()
export class CreateWholesalerUseCase {
  constructor(
    @Inject(SUPPLIER_REPO_TOKEN) private readonly repo: ISupplierRepository,
  ) {}

  async execute(dto: { userId: string; businessName: string; location: string; contactPhone: string; contactEmail: string; warehouseCapacityTons?: number }) {
    const supplier = new Supplier({
      id: uuidv4(),
      userId: dto.userId,
      type: 'WHOLESALER',
      businessName: dto.businessName,
      location: dto.location,
      contactPhone: dto.contactPhone,
      contactEmail: dto.contactEmail,
      isVerified: false,
      rating: 0,
      totalProducts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      farmer: null,
      wholesaler: { id: uuidv4(), warehouseCapacityTons: dto.warehouseCapacityTons || 100 } as any,
    });
    await this.repo.save(supplier);
    return supplier;
  }
}

@Injectable()
export class UpdateSupplierUseCase {
  constructor(
    @Inject(SUPPLIER_REPO_TOKEN) private readonly repo: ISupplierRepository,
  ) {}

  async execute(dto: { id: string; businessName: string; location: string; contactPhone: string; contactEmail: string }) {
    const supplier = await this.repo.findById(dto.id as any);
    if (!supplier) throw new NotFoundException('Supplier not found');
    supplier.updateProfile(dto.businessName, dto.location, dto.contactPhone, dto.contactEmail);
    await this.repo.save(supplier);
    return supplier;
  }
}

@Injectable()
export class DeleteSupplierUseCase {
  constructor(
    @Inject(SUPPLIER_REPO_TOKEN) private readonly repo: ISupplierRepository,
  ) {}

  async execute(id: string) {
    const supplier = await this.repo.findById(id);
    if (!supplier) throw new NotFoundException('Supplier not found');
    await this.repo.delete(id);
  }
}

@Injectable()
export class VerifySupplierUseCase {
  constructor(
    @Inject(SUPPLIER_REPO_TOKEN) private readonly repo: ISupplierRepository,
  ) {}

  async execute(dto: { id: string; notes?: string }) {
    const supplier = await this.repo.findById(dto.id as any);
    if (!supplier) throw new NotFoundException('Supplier not found');
    supplier.verify(dto.notes);
    await this.repo.save(supplier);
    return supplier;
  }
}


