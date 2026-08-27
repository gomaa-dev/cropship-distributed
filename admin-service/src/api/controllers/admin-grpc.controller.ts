import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateDepartmentUseCase } from '../../application/use-cases/department/create-department.use-case';
import { UpdateDepartmentUseCase } from '../../application/use-cases/department/update-department.use-case';
import { CreateDepartmentDto, UpdateDepartmentDto } from '@shared/dtos/admin/requests/department.dto';
import { IDepartmentReadRepository } from '../../domain/contracts/department-read-repository.interface';

export interface EmptyPayload {}

@Controller()
export class AdminGrpcController {
  constructor(
    private readonly createDepartmentUseCase: CreateDepartmentUseCase,
    private readonly updateDepartmentUseCase: UpdateDepartmentUseCase,
    @Inject(IDepartmentReadRepository)
    private readonly departmentReadRepo: IDepartmentReadRepository,
  ) {}

  @GrpcMethod('AdminService', 'AdminCreate')
  async create(data: CreateDepartmentDto) {
    const department = await this.createDepartmentUseCase.execute(data);
    return department.toObject();
  }

  @GrpcMethod('AdminService', 'AdminList')
  async list(_data: EmptyPayload) {
    return this.departmentReadRepo.list();
  }

  @GrpcMethod('AdminService', 'AdminUpdate')
  async update(data: UpdateDepartmentDto & { id: string }) {
    await this.updateDepartmentUseCase.execute({ id: data.id, ...data });
    return { message: 'Department updated' };
  }
}
