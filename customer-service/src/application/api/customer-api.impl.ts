import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import {
  CreateCustomerRequest,
  CreatedCustomerDto,
  ICustomerApi,
  AddressDto,
  CustomerDto,
} from '@shared/contracts/customer/api/customer-api.interface';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { CreateCustomerCommand } from '../commands/create-customer.command';
import { CreateCustomerUseCase } from '../use-cases/create-customer.usecase';
import { UpdateGatewayCustomerIdUseCase } from '../use-cases/update-gateway-customer-id.usecase';

/**
 * Customer API Implementation
 * Implements the public API contract for the Customer module
 * This is the facade that other modules use to interact with this module
 */
@Injectable()
export class CustomerAPI implements ICustomerApi {
  constructor(
    private readonly createCustomerUseCase: CreateCustomerUseCase,
    private readonly updateGatewayCustomerIdUseCase: UpdateGatewayCustomerIdUseCase,
    private readonly prisma: PrismaService,
  ) {}

  async createProfile(
    request: CreateCustomerRequest,
    context?: TransactionContext,
  ): Promise<CreatedCustomerDto> {
    // 1. Map Public Request -> Internal Command
    const command: CreateCustomerCommand = {
      userId: request.userId,
      type: request.type,
      email: request.email ?? null,
      name: request.name ?? null,
    };

    // 2. Execute Internal Logic
    const customer = await this.createCustomerUseCase.execute(command, context);

    // 3. Map Aggregate -> Public Result DTO
    return {
      customerId: customer.id.toString(),
      userId: customer.userId.value,
      status: 'SUCCESS',
    };
  }

  async getAddress(addressId: string): Promise<AddressDto | null> {
    const address = await this.prisma.customerAddressEntity.findUnique({
      where: { id: addressId },
      include: {
        customer: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!address) return null;

    return {
      id: address.id,
      customerId: address.customerId,
      street: address.street,
      city: address.city,
      state: address.state,
      country: address.country,
      postalCode: address.postalCode,
      latitude: address.latitude ?? null,
      longitude: address.longitude ?? null,
      recipientName: address.customer.user.name,
      recipientPhone: address.customer.user.phoneNumber,
    };
  }

  async findByUserId(userId: string): Promise<{ customerId: string } | null> {
    const customer = await this.prisma.customerEntity.findUnique({
      where: { userId },
    });

    if (!customer) return null;

    return { customerId: customer.id };
  }

  async findById(customerId: string): Promise<CustomerDto | null> {
    const customer = await this.prisma.customerEntity.findUnique({
      where: { id: customerId },
      include: { user: true },
    });

    if (!customer) return null;

    return {
      id: customer.id,
      userId: customer.userId,
      gatewayCustomerId: customer.gatewayCustomerId,
      paymentGateway: customer.paymentGateway,
      email: customer.user.email,
      name: customer.user.name,
      phoneNumber: customer.user.phoneNumber,
      isActive: customer.user.isActive,
      emailVerified: customer.user.emailVerified,
      phoneVerified: customer.user.phoneVerified,
      isDeleted: customer.deletedAt !== null || customer.user.deletedAt !== null,
    };
  }

  async updateGatewayCustomerId(customerId: string, gateway: string, gatewayCustomerId: string): Promise<void> {
    await this.updateGatewayCustomerIdUseCase.execute(customerId, gateway, gatewayCustomerId);
  }
}



