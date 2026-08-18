import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';

import { ISocialProviderLinkRepository } from '../../../domain/contracts/social-provider-link.repository.interface';
import {
  SocialProviderLink,
  SocialProviderLinkProps,
} from '../../../domain/aggregates/social-provider-link.aggregate';
import {
  SocialProviderId,
  SocialProviderType,
} from '../../../domain/value-objects/social-provider.vo';
import {
  SocialProviderLinkPersistenceMapper,
  SocialProviderLinkPersistenceProps,
} from '../mappers/social-provider-link-persistence.mapper';
import { SocialProviderLinkPersistenceStrategy } from '../mappers/social-provider-link-persistence.strategy';

@Injectable()
export class SocialProviderLinkRepository
  extends BaseRepository<
    SocialProviderLink,
    SocialProviderLinkProps,
    SocialProviderLinkPersistenceProps,
    SocialProviderLinkPersistenceStrategy
  >
  implements ISocialProviderLinkRepository
{
  constructor(prisma: PrismaService, strategy: SocialProviderLinkPersistenceStrategy) {
    super(prisma, strategy, 'socialProviderLinkEntity');
  }

  protected trackState(link: SocialProviderLink): void {
    const persistenceProps = SocialProviderLinkPersistenceMapper.toPersistence(link);
    this.snapshots.set(link, persistenceProps);
  }

  async findByProviderIdentity(
    providerType: SocialProviderType,
    providerUserId: SocialProviderId,
  ): Promise<SocialProviderLink | null> {
    const entity = await this.prisma.socialProviderLinkEntity.findUnique({
      where: {
        providerType_providerUserId: {
          providerType: providerType.value as any,
          providerUserId: providerUserId.value,
        },
      },
    });
    if (!entity) return null;

    const domain = SocialProviderLinkPersistenceMapper.toDomain(entity);
    this.trackState(domain);
    return domain;
  }

  async findByUserAndProvider(
    userId: UserId,
    providerType: SocialProviderType,
  ): Promise<SocialProviderLink | null> {
    const entity = await this.prisma.socialProviderLinkEntity.findUnique({
      where: {
        userId_providerType: {
          userId: userId.value,
          providerType: providerType.value as any,
        },
      },
    });
    if (!entity) return null;

    const domain = SocialProviderLinkPersistenceMapper.toDomain(entity);
    this.trackState(domain);
    return domain;
  }

  async findAllByUserId(userId: UserId): Promise<SocialProviderLink[]> {
    const entities = await this.prisma.socialProviderLinkEntity.findMany({
      where: { userId: userId.value },
    });
    return entities.map((e) => {
      const domain = SocialProviderLinkPersistenceMapper.toDomain(e);
      this.trackState(domain);
      return domain;
    });
  }

  async delete(linkId: string): Promise<void> {
    await this.prisma.socialProviderLinkEntity.delete({
      where: { id: linkId },
    });
  }

  protected override getWhereClause(id: string, version: number): any {
    return {
      id,
      version,
    };
  }
}
