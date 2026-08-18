import { Injectable } from '@nestjs/common';

import { TokenType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { ITokenRepository } from '../../../domain/contracts/token.repository.interface';
import { Token, TokenProps } from '../../../domain/aggregates/token.aggregate';
import { TokenId } from '../../../domain/value-objects/token-id.vo';

import { TokenPersistenceMapper, TokenPersistenceProps } from '../mappers/token-persistence.mapper';
import { TokenPersistenceStrategy } from '../mappers/token-persistence.strategy';

@Injectable()
export class TokenRepository
  extends BaseRepository<Token, TokenProps, TokenPersistenceProps, TokenPersistenceStrategy>
  implements ITokenRepository
{
  constructor(
    prisma: PrismaService,
    strategy: TokenPersistenceStrategy,
    
  ) {
    super(prisma, strategy, 'tokenEntity');
  }

  protected trackState(token: Token): void {
    const persistenceProps = TokenPersistenceMapper.toPersistence(token);
    this.snapshots.set(token, persistenceProps);
  }

  async findById(id: TokenId): Promise<Token | null> {
    const entity = await this.prisma.tokenEntity.findUnique({
      where: { id: id.toNumber() },
    });
    if (!entity) return null;

    const domain = TokenPersistenceMapper.toDomain(entity);
    this.trackState(domain);
    return domain;
  }

  async findByToken(token: string): Promise<Token | null> {
    const tokenEntity = await this.prisma.tokenEntity.findUnique({
      where: {
        token,
      },
      include: {
        user: {
          select: {
            email: true,
            emailVerified: true,
          },
        },
      },
    });
    if (!tokenEntity) {
      return null;
    }
    const tokenModel = TokenPersistenceMapper.toDomain(tokenEntity);
    this.trackState(tokenModel);

    return tokenModel;
  }

  async findAllActiveByUser(userId: UserId, type?: TokenType): Promise<Token[]> {
    const entities = await this.prisma.tokenEntity.findMany({
      where: {
        userId: userId.value,
        type,
        isValid: true,
        expiresAt: { gt: new Date() },
      },
    });
    return entities.map((e) => {
      const domain = TokenPersistenceMapper.toDomain(e);
      this.trackState(domain);
      return domain;
    });
  }

  override async save(token: Token): Promise<void> {
    await super.save(token);
  }

  async saveMany(tokens: Token[]): Promise<void> {
    const allEvents = tokens.flatMap((u) => u.pullEvents());

    await this.prisma.$transaction(async (tx) => {
      for (const token of tokens) {
        const original = this.getSnapshot(token);
        const isNew = !original;

        if (isNew) {
          await tx.tokenEntity.create({
            data: this.strategy.toPrismaCreate(token),
          });
        } else {
          await tx.tokenEntity.update({
            where: {
              id: token.id.toNumber(),
              version: original.version,
            },
            data: this.strategy.toPrismaUpdateWithDiff(token, original),
          });
        }
      }

      if (allEvents.length > 0) {
        await this.persistEvents(tx, allEvents);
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

