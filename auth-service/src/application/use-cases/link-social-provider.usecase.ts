import { Injectable } from '@nestjs/common';

import { UserId } from '@shared/domain/value-object/user-id.vo';

import { ISocialProviderLinkRepository } from '../../domain/contracts/social-provider-link.repository.interface';
import {
  SocialProviderAlreadyLinkedException,
  SocialProviderConflictException,
} from '../../domain/exceptions/auth.exceptions';
import { SocialProviderLink } from '../../domain/aggregates/social-provider-link.aggregate';
import {
  SocialProviderId,
  SocialProviderType,
} from '../../domain/value-objects/social-provider.vo';
import { IFirebaseAuthGateway } from '../contracts/firebase-auth.gateway.interface';

@Injectable()
export class LinkSocialProviderUseCase {
  constructor(
    private readonly firebaseGateway: IFirebaseAuthGateway,
    private readonly socialRepo: ISocialProviderLinkRepository,
  ) {}

  async execute(command: { userId: UserId; idToken: string }): Promise<void> {
    const { userId, idToken } = command;

    // 1. Verify Firebase Token
    const firebaseUser = await this.firebaseGateway.verifyIdToken(idToken);
    const providerType = SocialProviderType.fromFirebaseProviderId(firebaseUser.providerId);
    const providerUserId = SocialProviderId.fromString(firebaseUser.uid);

    // 2. Check if already linked to THIS user
    const existingForUser = await this.socialRepo.findByUserAndProvider(userId, providerType);
    if (existingForUser) {
      throw new SocialProviderAlreadyLinkedException({ provider: providerType.value });
    }

    // 3. Check if already linked to ANOTHER user (Conflict)
    const existingForOther = await this.socialRepo.findByProviderIdentity(
      providerType,
      providerUserId,
    );
    if (existingForOther) {
      throw new SocialProviderConflictException({ provider: providerType.value });
    }

    // 4. Create and Save Link (Events added internally in create)
    const link = SocialProviderLink.create({
      userId,
      providerType,
      providerUserId: providerUserId.toString(),
    });

    await this.socialRepo.save(link);
  }
}
