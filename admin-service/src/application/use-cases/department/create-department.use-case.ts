import { Injectable } from '@nestjs/common';
import { AdminDepartment } from '../../../domain/aggregates/admin-department.entity';
import { IDepartmentRepository } from '../../../domain/contracts/department.repository.interface';

export interface CreateDepartmentCommand {
  name: string;
  description?: string;
  escalationTimeoutMinutes?: number;
}

@Injectable()
export class CreateDepartmentUseCase {
  constructor(private readonly departmentRepository: IDepartmentRepository) {}

  async execute(command: CreateDepartmentCommand): Promise<AdminDepartment> {
    const department = AdminDepartment.create(command);
    await this.departmentRepository.save(department);
    return department;
  }
}



