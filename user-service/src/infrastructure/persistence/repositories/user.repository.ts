import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { IUserRepository } from '../../../domain/contracts/user.repository.interface';
import { User, UserProps } from '../../../domain/aggregates/user.aggregate';
import { UserPersistenceMapper, UserPersistenceProps } from '../mappers/user-persistence.mapper';
import { UserPersistenceStrategy } from '../strategies/user-persistence.strategy';

@Injectable()
export class UserRepository
  extends BaseRepository<User, UserProps, UserPersistenceProps, UserPersistenceStrategy>
  implements IUserRepository
{
  constructor(prisma: PrismaService, strategy: UserPersistenceStrategy) {
    super(prisma, strategy, 'userEntity');
  }

  protected trackState(user: User): void {
    const persistenceProps = UserPersistenceMapper.toPersistence(user);
    this.snapshots.set(user, persistenceProps);
  }

  // ===========================================================================
  // PERSISTENCE
  // ===========================================================================

  override async save(user: User, context?: TransactionContext): Promise<void> {
    await super.save(user, context);
  }

  async saveMany(users: User[]): Promise<void> {
    const userIds = users.map((u) => u.id.value);
    const existingRecords = await this.prisma.userEntity.findMany({
      where: { id: { in: userIds } },
      select: { id: true, version: true },
    });
    const existingMap = new Map(existingRecords.map((r) => [r.id, r]));

    const allEvents = users.flatMap((u) => u.pullEvents());

    try {
      await this.prisma.$transaction(async (tx) => {
        for (const user of users) {
          const id = user.id.value;
          const existing = existingMap.get(id);

          if (!existing) {
            await tx.userEntity.create({
              data: this.strategy.toPrismaCreate(user),
            });
          } else {
            await tx.userEntity.update({
              where: { id_version: { id, version: existing.version } },
              data: {
                ...UserPersistenceMapper.toPersistence(user),
                version: { increment: 1 },
              },
            });
          }
        }

        if (allEvents.length > 0) {
          await this.persistEvents(tx as any, allEvents);
        }
      });
    } catch (error) {
      if ((error as any).code === 'P2025') {
        throw new Error('Concurrency conflict in batch save');
      }
      throw error;
    }
  }

  async delete(id: UserId): Promise<void> {
    const userId = id.value;
    const current = await this.prisma.userEntity.findUnique({
      where: { id: userId },
      select: { version: true },
    });

    if (!current) return;

    await this.prisma.userEntity.update({
      where: { id_version: { id: userId, version: current.version } },
      data: {
        deletedAt: new Date(),
        isActive: false,
        version: { increment: 1 },
      },
    });
  }

  // ===========================================================================
  // AGGREGATE LOADING
  // ===========================================================================

  async findById(id: UserId, includeDeleted: boolean = false): Promise<User | null> {
    const raw = await this.prisma.userEntity.findFirst({
      where: {
        id: id.value,
        ...(includeDeleted ? {} : PrismaUtil.onlyActive()),
      },
    });
    if (!raw) return null;

    const user = UserPersistenceMapper.toDomain(raw);
    this.trackState(user);
    return user;
  }

  async findByIds(ids: Array<UserId>): Promise<User[]> {
    const stringIds = ids.map((id) => id.value);

    const where: Prisma.UserEntityWhereInput = {
      id: { in: stringIds },
      ...PrismaUtil.onlyActive(),
    };

    const raw = await this.prisma.userEntity.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return raw.map((raw) => {
      const user = UserPersistenceMapper.toDomain(raw);
      this.trackState(user);
      return user;
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const raw = await this.prisma.userEntity.findFirst({
      where: {
        email,
        ...PrismaUtil.onlyActive(),
      },
    });
    if (!raw) return null;

    const user = UserPersistenceMapper.toDomain(raw);
    this.trackState(user);
    return user;
  }

  async findByPhoneNumber(phoneNumber: string): Promise<User | null> {
    const normalized = phoneNumber.startsWith('+') ? phoneNumber : '+' + phoneNumber;
    const withoutPlus = normalized.startsWith('+') ? normalized.slice(1) : normalized;

    const raw = await this.prisma.userEntity.findFirst({
      where: {
        phoneNumber: { in: [normalized, withoutPlus] },
        ...PrismaUtil.onlyActive(),
      },
    });
    if (!raw) return null;

    const user = UserPersistenceMapper.toDomain(raw);
    this.trackState(user);
    return user;
  }

  // ===========================================================================
  // EXISTENCE CHECKS
  // ===========================================================================

  async exists(id: UserId): Promise<boolean> {
    const count = await this.prisma.userEntity.count({
      where: { id: id.value, deletedAt: null },
    });
    return count > 0;
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.prisma.userEntity.count({
      where: { email, deletedAt: null },
    });
    return count > 0;
  }
}



