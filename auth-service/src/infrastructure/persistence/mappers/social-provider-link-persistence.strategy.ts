import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import {
  SocialProviderLink,
  SocialProviderLinkProps,
} from '../../../domain/aggregates/social-provider-link.aggregate';
import {
  SocialProviderLinkPersistenceMapper,
  SocialProviderLinkPersistenceProps,
} from './social-provider-link-persistence.mapper';

@Injectable()
export class SocialProviderLinkPersistenceStrategy extends BasePersistenceStrategy<
  SocialProviderLink,
  SocialProviderLinkProps,
  SocialProviderLinkPersistenceProps,
  Prisma.SocialProviderLinkEntityCreateInput,
  Prisma.SocialProviderLinkEntityUpdateInput
> {
  toPrismaCreate(domain: SocialProviderLink): Prisma.SocialProviderLinkEntityCreateInput {
    const props = SocialProviderLinkPersistenceMapper.toPersistence(domain);
    return {
      id: props.id,
      user: { connect: { id: props.userId } },
      providerType: props.providerType as any,
      providerUserId: props.providerUserId,
      linkedAt: props.linkedAt,
      updatedAt: props.updatedAt,
      version: props.version,
    };
  }

  toPrismaUpdateWithDiff(
    domain: SocialProviderLink,
    original: SocialProviderLinkPersistenceProps,
  ): Prisma.SocialProviderLinkEntityUpdateInput {
    const current = SocialProviderLinkPersistenceMapper.toPersistence(domain);

    const diff = this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'providerType', 'providerUserId', 'linkedAt', 'version'],
    });

    // Cast because computeDiff returns Partial<SocialProviderLinkPersistenceProps>
    // and we need to ensure it matches Prisma.SocialProviderLinkEntityUpdateInput
    return diff as Prisma.SocialProviderLinkEntityUpdateInput;
  }
}
