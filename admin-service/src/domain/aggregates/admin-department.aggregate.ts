import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { DepartmentId } from '../value-objects/department-id.vo';

export interface AdminDepartmentProps {
  id: DepartmentId;
  name: string;
  description: string | null;
  escalationTimeoutMinutes: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class AdminDepartment extends BaseAggregateRoot<AdminDepartmentProps> {
  private constructor(private readonly _props: AdminDepartmentProps) {
    super();
  }

  static create(data: {
    name: string;
    description?: string;
    escalationTimeoutMinutes?: number;
  }): AdminDepartment {
    return new AdminDepartment({
      id: DepartmentId.create(),
      name: data.name,
      description: data.description || null,
      escalationTimeoutMinutes: data.escalationTimeoutMinutes || 60,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
    });
  }

  static rehydrate(props: AdminDepartmentProps): AdminDepartment {
    return new AdminDepartment(props);
  }

  override get id(): DepartmentId {
    return this._props.id;
  }

  get name(): string {
    return this._props.name;
  }

  get description(): string | null {
    return this._props.description;
  }

  get escalationTimeoutMinutes(): number {
    return this._props.escalationTimeoutMinutes;
  }

  get isActive(): boolean {
    return this._props.isActive;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  override get version(): number {
    return this._props.version;
  }

  override getOriginalState(): AdminDepartmentProps {
    return { ...this._props };
  }

  update(data: { name?: string; description?: string; escalationTimeoutMinutes?: number }): void {
    if (data.name) this._props.name = data.name;
    if (data.description !== undefined) this._props.description = data.description;
    if (data.escalationTimeoutMinutes !== undefined)
      this._props.escalationTimeoutMinutes = data.escalationTimeoutMinutes;
    this._props.updatedAt = new Date();
  }

  deactivate(): void {
    this._props.isActive = false;
    this._props.updatedAt = new Date();
  }

  toObject(): AdminDepartmentProps {
    return { ...this._props };
  }
}

