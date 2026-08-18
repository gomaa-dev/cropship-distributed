import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { Admin, AdminProps } from '../../../domain/aggregates/admin.aggregate';
import { AdminPersistenceMapper, AdminPersistenceProps } from '../mappers/admin-persistence.mapper';
import { ActionPersistenceMapper } from '../mappers/action-persistence.mapper';

@Injectable()
export class AdminPersistenceStrategy extends BasePersistenceStrategy<
  Admin,
  AdminProps,
  AdminPersistenceProps,
  Prisma.AdminEntityCreateInput,
  Prisma.AdminEntityUpdateInput
> {
  toPrismaCreate(admin: Admin): Prisma.AdminEntityCreateInput {
    const props = AdminPersistenceMapper.toPersistence(admin);
    const newActions = admin.newActions;

    const input: Prisma.AdminEntityCreateInput = {
      id: props.id,
      user: { connect: { id: props.userId } },
      displayName: props.displayName,
      avatarUrl: props.avatarUrl,
      role: props.role,
      permissions: props.permissions,
      isActive: props.isActive,
      lastActiveAt: props.lastActiveAt,
      version: 1,
      department: props.departmentId ? { connect: { id: props.departmentId } } : undefined,
      reportsTo: props.reportsToId ? { connect: { id: props.reportsToId } } : undefined,
    };

    if (newActions.length > 0) {
      input.actions = {
        create: newActions.map(a => {
          const { admin: _, ...data } = ActionPersistenceMapper.toPersistence(a);
          return data as any;
        })
      };
      admin.clearNewActions();
    }

    return input;
  }

  toPrismaUpdateWithDiff(
    admin: Admin,
    original: AdminPersistenceProps,
  ): Prisma.AdminEntityUpdateInput {
    const current = AdminPersistenceMapper.toPersistence(admin);
    const newActions = admin.newActions;

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'createdAt', 'version'],
      excludeFields: ['departmentId', 'reportsToId'],
      includeVersion: true,
    });

    const update: Prisma.AdminEntityUpdateInput = {
      ...scalarDiff,
    };

    if (current.departmentId !== original.departmentId) {
      update.department = current.departmentId 
        ? { connect: { id: current.departmentId } } 
        : { disconnect: true };
    }

    if (current.reportsToId !== original.reportsToId) {
      update.reportsTo = current.reportsToId 
        ? { connect: { id: current.reportsToId } } 
        : { disconnect: true };
    }

    if (newActions.length > 0) {
      update.actions = {
        create: newActions.map(a => {
          const { admin: _, ...data } = ActionPersistenceMapper.toPersistence(a);
          return data as any;
        })
      };
      admin.clearNewActions();
    }

    return update;
  }
}
