import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateCustomerCommand } from '../../application/commands/create-customer.command';
import { CustomerDtoMapper, CustomerPublicDto } from '../../application/mappers/customer-dto.mapper';
import { CreateCustomerUseCase } from '../../application/use-cases/create-customer.usecase';
import { FindCustomerByIdUseCase } from '../../application/use-cases/find-customer-by-id.usecase';
import { CreateCustomerDto } from '@shared/dtos/customer/create-customer.dto';

export interface CustomerFindByIdPayload {
  id: string;
}

@Controller()
export class CustomerGrpcController {
  constructor(
    private readonly createCustomerUseCase: CreateCustomerUseCase,
    private readonly findCustomerByIdUseCase: FindCustomerByIdUseCase,
  ) {}

  @GrpcMethod('CustomerService', 'CustomerCreate')
  async create(data: CreateCustomerDto & { userId: string }): Promise<CustomerPublicDto> {
    const createCustomerCommand: CreateCustomerCommand = {
      email: data.email ?? null,
      name: data.name ?? null,
      userId: data.userId,
    };

    const customer = await this.createCustomerUseCase.execute(createCustomerCommand);
    return CustomerDtoMapper.toPublic(customer);
  }

  @GrpcMethod('CustomerService', 'CustomerFindById')
  async findById(data: CustomerFindByIdPayload): Promise<CustomerPublicDto> {
    const customer = await this.findCustomerByIdUseCase.execute(data.id);
    return CustomerDtoMapper.toPublic(customer);
  }
}
