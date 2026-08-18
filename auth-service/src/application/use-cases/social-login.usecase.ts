import { Injectable, Logger } from '@nestjs/common';
import { v4 as uuidV4 } from 'uuid';

import { UserRole } from '@shared/domain/enums';
import { CreateUserDto, UserIdentityDto } from '@shared/contracts/user/api/user-api.interface';

import { UserId } from '@shared/domain/value-object/user-id.vo';

import { ISocialProviderLinkRepository } from '../../domain/contracts/social-provider-link.repository.interface';
import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import { SocialLoginAccountDeactivatedException } from '../../domain/exceptions/auth.exceptions';
import { SocialProviderLink } from '../../domain/aggregates/social-provider-link.aggregate';
import { UserToken } from '../../domain/aggregates/user-token.aggregate';
import { AuthResponse } from '../../domain/types/auth-tokens.type';
import { RefreshTokenPayload } from '../../domain/types/refresh-token-payload';
import { TokenFamily } from '../../domain/value-objects';
import {
  SocialProviderId,
  SocialProviderType,
} from '../../domain/value-objects/social-provider.vo';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IFirebaseAuthGateway } from '../contracts/firebase-auth.gateway.interface';
import { IJwtService } from '../contracts/jwt-token.service.interface';

@Injectable()
export class SocialLoginUseCase {
  private readonly logger = new Logger(SocialLoginUseCase.name);

  constructor(
    private readonly firebaseGateway: IFirebaseAuthGateway,
    private readonly socialRepo: ISocialProviderLinkRepository,
    private readonly userGateway: IAuthUserGateway,
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly jwtService: IJwtService,
  ) {}

  async execute(command: {
    idToken: string;
    tokenFamily?: string;
    browserInfo?: string;
    ipAddress?: string;
  }): Promise<AuthResponse> {
    const { idToken, tokenFamily, browserInfo, ipAddress } = command;

    // 1. Verify Firebase Token
    const firebaseUser = await this.firebaseGateway.verifyIdToken(idToken);
    const providerType = SocialProviderType.fromFirebaseProviderId(firebaseUser.providerId);
    const providerUserId = SocialProviderId.fromString(firebaseUser.uid);

    // 2. Check for existing link
    let link = await this.socialRepo.findByProviderIdentity(providerType, providerUserId);
    let userId: UserId;
    let isNewUser = false;
    let wasAutoLinked = false;

    if (link) {
      userId = link.userId;
    } else {
      // 3. User not linked - check by email
      const existingUser = await this.userGateway.findByEmail(firebaseUser.email);

      if (existingUser) {
        userId = UserId.fromString(existingUser.id);
        // Auto-link if email is verified by social provider or system
        if (firebaseUser.emailVerified || existingUser.emailVerified) {
          link = SocialProviderLink.create({
            userId,
            providerType,
            providerUserId: providerUserId.toString(),
          });
          wasAutoLinked = true;

          if (firebaseUser.emailVerified && !existingUser.emailVerified) {
            await this.userGateway.markEmailAsVerified(userId);
          }
        } else {
          // Email exists but not verified - link forbidden to prevent hijacking
          throw new Error(
            'Email already exists. Please login with password and link your social account.',
          );
        }
      } else {
        // 4. Register new user
        const newUser = await this.userGateway.createUser(
          new CreateUserDto({
            email: firebaseUser.email,
            passwordHash: null,
            role: UserRole.CUSTOMER,
            name: firebaseUser.name,
          }),
        );
        userId = UserId.fromString(newUser.id);

        // 4.1 Reload user to ensure we have any synchronously created profiles (like CustomerId)
        const freshUser = await this.userGateway.findById(userId);
        if (freshUser) {
          // Update local reference to include the newly assigned profile IDs
          newUser.customerId = freshUser.customerId;
          newUser.supplierId = freshUser.supplierId;
        }

        link = SocialProviderLink.create({
          userId,
          providerType,
          providerUserId: providerUserId.toString(),
        });
        isNewUser = true;

        if (firebaseUser.emailVerified) {
          await this.userGateway.markEmailAsVerified(userId);
        }
      }
    }

    // 5. Load full user identity for tokens (redundant if just created, but ensures safety for existing users)
    const user = await this.userGateway.findById(userId);
    if (!user || !user.isActive || user.deletedAt) {
      throw new SocialLoginAccountDeactivatedException();
    }

    // 6. Generate Tokens
    const jti = uuidV4();
    const accessToken = await this.jwtService.signAsyncAccessToken({
      userId: user.id,
      userRole: user.role,
      jti,
    });

    const refreshTokenPayload: RefreshTokenPayload = {
      userId: user.id,
      tokenFamily: tokenFamily || uuidV4(),
    };

    const refreshToken = await this.jwtService.signAsyncRefreshToken(refreshTokenPayload);

    const userToken = UserToken.create({
      userId,
      refreshToken,
      tokenFamily: TokenFamily.fromString(refreshTokenPayload.tokenFamily),
      expiresAt: this.jwtService.getRefreshTokenExpirationDate(),
      browserInfo: browserInfo || null,
      ipAddress: ipAddress || null,
    });

    await this.userTokenRepo.save(userToken);

    // 7. Mark login completed and Save link with events
    if (link) {
      link.completeLogin(isNewUser, wasAutoLinked);
      await this.socialRepo.save(link);
    }

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        phoneNumber: user.phoneNumber,
        name: user.name || '',
        role: user.role,
        preferredLanguage: user.preferredLanguage,
        hasCompletedOnboarding: user.hasCompletedOnboarding,
        phoneVerified: user.phoneVerified,
        customerId: user.customerId,
        supplierId: user.supplierId,
        type: user.type,
      },
      isNewUser,
      wasAutoLinked,
    };
  }
}

