import { UserId } from '@shared/domain/value-object/user-id.vo';

import { SocialProviderLink } from '../aggregates/social-provider-link.aggregate';
import { SocialProviderId, SocialProviderType } from '../value-objects/social-provider.vo';

export abstract class ISocialProviderLinkRepository {
  abstract findByProviderIdentity(
    providerType: SocialProviderType,
    providerUserId: SocialProviderId,
  ): Promise<SocialProviderLink | null>;

  abstract findByUserAndProvider(
    userId: UserId,
    providerType: SocialProviderType,
  ): Promise<SocialProviderLink | null>;

  abstract findAllByUserId(userId: UserId): Promise<SocialProviderLink[]>;

  abstract save(link: SocialProviderLink): Promise<void>;

  abstract delete(linkId: string): Promise<void>;
}


