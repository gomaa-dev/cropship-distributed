import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';

import { IUserTokenRepository } from '../../../domain/contracts/user-token.repository.interface';
import {
  UserToken,
  UserTokenPersistenceProps,
  UserTokenProps,
} from '../../../domain/aggregates/user-token.aggregate';
import { SessionId, TokenFamily } from '../../../domain/value-objects';
import { UserTokenPersistenceMapper } from '../mappers/user-token-persistence.mapper';
import { UserTokenPersistenceStrategy } from '../mappers/user-token-persistence.strategy';

@Injectable()
export class UserTokenRepository
  extends BaseRepository<
    UserToken,
    UserTokenProps,
    UserTokenPersistenceProps,
    UserTokenPersistenceStrategy
  >
  implements IUserTokenRepository
{
  constructor(prisma: PrismaService, strategy: UserTokenPersistenceStrategy) {
    super(prisma, strategy, 'userTokenEntity');
  }

  protected trackState(token: UserToken): void {
    const persistenceProps = UserTokenPersistenceMapper.toPersistence(token);
    this.snapshots.set(token, persistenceProps);
  }

  async findById(id: SessionId): Promise<UserToken | null> {
    const entity = await this.prisma.userTokenEntity.findUnique({
      where: { id: id.toNumber() },
    });
    if (!entity) return null;

    const domain = UserTokenPersistenceMapper.toDomain(entity);
    this.trackState(domain);
    return domain;
  }

  async findByRefreshToken(refreshToken: string): Promise<UserToken | null> {
    const entity = await this.prisma.userTokenEntity.findUnique({
      where: { refreshToken },
    });
    if (!entity) return null;

    const domain = UserTokenPersistenceMapper.toDomain(entity);
    this.trackState(domain);
    return domain;
  }

  async findActiveByFamily(tokenFamily: TokenFamily): Promise<UserToken[]> {
    const entities = await this.prisma.userTokenEntity.findMany({
      where: {
        tokenFamily: tokenFamily.toString(),
        isValid: true,
      },
    });
    return entities.map((e) => {
      const domain = UserTokenPersistenceMapper.toDomain(e);
      this.trackState(domain);
      return domain;
    });
  }

  async findAllActiveByUser(userId: UserId): Promise<UserToken[]> {
    const entities = await this.prisma.userTokenEntity.findMany({
      where: {
        userId: userId.value,
        isValid: true,
      },
    });
    return entities.map((e) => {
      const domain = UserTokenPersistenceMapper.toDomain(e);
      this.trackState(domain);
      return domain;
    });
  }

  async saveMany(tokens: UserToken[]): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      for (const token of tokens) {
        const data = UserTokenPersistenceMapper.toPersistence(token);
        const id = token.id.toNumber();

        if (id === 0) {
          // ✅ Recommended: Upsert ensures we don't crash on duplicate refresh tokens
          await tx.userTokenEntity.upsert({
            where: { refreshToken: data.refreshToken },
            create: data,
            update: data,
          });
        } else {
          // ✅ Surgical Update: Targeted by ID for existing records
          await tx.userTokenEntity.update({
            where: { id },
            data: data,
          });
        }
      }
    });
  }

  protected override getWhereClause(id: string, version: number): any {
    return {
      id: Number(id),
      version,
    };
  }
}
