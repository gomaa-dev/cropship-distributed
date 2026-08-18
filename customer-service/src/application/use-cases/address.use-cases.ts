import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { CustomerAddress } from '../../domain/aggregates/customer/entities/customer-address.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class AddAddressUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: any): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    customer.addresses.push(new CustomerAddress({
      id: dto.id || randomUUID(),
      customerId: dto.customerId,
      isDefault: dto.isDefault || false,
      type: dto.type || 'SHIPPING',
      country: dto.country,
      city: dto.city,
      street: dto.street,
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    await this.customerRepo.save(customer);
  }
}

@Injectable()
export class UpdateAddressUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { customerId: string; addressId: string; city?: string; street?: string; country?: string }): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    const addr = customer.addresses.find(a => a.id === dto.addressId);
    if (!addr) throw new NotFoundException('Address not found');
    if (dto.city) addr.city = dto.city;
    if (dto.street) addr.street = dto.street;
    if (dto.country) addr.country = dto.country;
    (addr as any).updatedAt = new Date();
    await this.customerRepo.save(customer);
  }
}

@Injectable()
export class RemoveAddressUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { customerId: string; addressId: string }): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    customer.addresses = customer.addresses.filter(a => a.id !== dto.addressId);
    await this.customerRepo.save(customer);
  }
}

@Injectable()
export class SetDefaultAddressUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { customerId: string; addressId: string }): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    for (const addr of customer.addresses) {
      addr.isDefault = (addr.id === dto.addressId);
    }
    await this.customerRepo.save(customer);
  }
}

@Injectable()
export class GetCustomerAddressUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { customerId: string; addressId: string }): Promise<any> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    const addr = customer.addresses.find(a => a.id === dto.addressId);
    if (!addr) throw new NotFoundException('Address not found');
    return addr;
  }
}

@Injectable()
export class GetCustomerAddressesUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { customerId: string }): Promise<any> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    return { addresses: customer.addresses };
  }
}


