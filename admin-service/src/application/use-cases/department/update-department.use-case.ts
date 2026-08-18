import { Injectable } from '@nestjs/common';
import { DepartmentNotFoundException } from '../../../domain/exceptions/admin.exceptions';
import { DepartmentId } from '../../../domain/value-objects/department-id.vo';
import { IDepartmentRepository } from '../../../domain/contracts/department.repository.interface';

export interface UpdateDepartmentCommand {
  id: string;
  name?: string;
  description?: string;
  escalationTimeoutMinutes?: number;
  isActive?: boolean;
}

@Injectable()
export class UpdateDepartmentUseCase {
  constructor(private readonly departmentRepository: IDepartmentRepository) {}

  async execute(command: UpdateDepartmentCommand): Promise<void> {
    const department = await this.departmentRepository.findById(DepartmentId.fromString(command.id as any));
    if (!department) {
      throw new DepartmentNotFoundException(command.id);
    }

    department.update({
      name: command.name,
      description: command.description,
      escalationTimeoutMinutes: command.escalationTimeoutMinutes,
    });

    if (command.isActive === false) {
      department.deactivate();
    }

    await this.departmentRepository.save(department);
  }
}





