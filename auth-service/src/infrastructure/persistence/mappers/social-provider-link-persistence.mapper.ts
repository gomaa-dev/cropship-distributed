import { SocialProviderLinkEntitySchema } from 'generated/zod';

import { UserId } from '@shared/domain/value-object/user-id.vo';

import {
  SocialProviderLink,
  SocialProviderLinkProps,
} from '../../../domain/aggregates/social-provider-link.aggregate';
import {
  SocialProviderId,
  SocialProviderLinkId,
  SocialProviderType,
} from '../../../domain/value-objects/social-provider.vo';

export interface SocialProviderLinkPersistenceProps {
  id: string;
  userId: string;
  providerType: string;
  providerUserId: string;
  linkedAt: Date;
  updatedAt: Date;
  version: number;
}

export class SocialProviderLinkPersistenceMapper {
  static toDomain(raw: unknown): SocialProviderLink {
    const data = SocialProviderLinkEntitySchema.parse(raw);
    const props: SocialProviderLinkProps = {
      id: SocialProviderLinkId.fromString(data.id),
      userId: UserId.fromString(data.userId),
      providerType: SocialProviderType.fromEnum(data.providerType as any),
      providerUserId: SocialProviderId.fromString(data.providerUserId),
      linkedAt: data.linkedAt,
      updatedAt: data.updatedAt,
      version: data.version ?? 1,
    };
    return SocialProviderLink.rehydrate(props);
  }

  static toPersistence(link: SocialProviderLink): SocialProviderLinkPersistenceProps {
    const props = link.getOriginalState();
    return {
      id: props.id.toString(),
      userId: props.userId.toString(),
      providerType: props.providerType.toString(),
      providerUserId: props.providerUserId.toString(),
      linkedAt: props.linkedAt,
      updatedAt: props.updatedAt,
      version: props.version,
    };
  }
}
