import { Injectable } from '@nestjs/common';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { ISocialProviderLinkRepository } from '../../domain/contracts/social-provider-link.repository.interface';
import { SocialProviderType } from '../../domain/value-objects/social-provider.vo';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { 
  SocialProviderNotLinkedException, 
  CannotUnlinkLastLoginMethodException 
} from '../../domain/exceptions/auth.exceptions';

@Injectable()
export class UnlinkSocialProviderUseCase {
  constructor(
    private readonly socialRepo: ISocialProviderLinkRepository,
    private readonly userGateway: IAuthUserGateway,
  ) {}

  async execute(command: {
    userId: UserId;
    providerType: SocialProviderType;
  }): Promise<void> {
    const { userId, providerType } = command;

    // 1. Check if link exists
    const link = await this.socialRepo.findByUserAndProvider(userId, providerType);
    if (!link) {
      throw new SocialProviderNotLinkedException({ provider: providerType.value });
    }

    // 2. Business Rule: Ensure user has another way to login
    const allLinks = await this.socialRepo.findAllByUserId(userId);
    const user = await this.userGateway.findById(userId);
    
    // Check if user has a password set
    const hasPassword = user && user.passwordHash !== null;
    const hasOtherSocialLinks = allLinks.length > 1;

    if (!hasPassword && !hasOtherSocialLinks) {
      throw new CannotUnlinkLastLoginMethodException();
    }

    // 3. Delete link
    await this.socialRepo.delete(link.id.value);
  }
}
