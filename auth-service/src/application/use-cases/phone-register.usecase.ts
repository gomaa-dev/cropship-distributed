import { Injectable, Logger } from '@nestjs/common';
import { v4 as uuidV4 } from 'uuid';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import { UserRole, CustomerType } from '@shared/domain/enums';
import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';

import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IPasswordService } from '../contracts/password.service.interface';
import { IJwtService } from '../contracts/jwt-token.service.interface';
import { IAkedlyService } from '../contracts/akedly.service.interface';
import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';

import { UserToken } from '../../domain/aggregates/user-token.aggregate';
import { TokenFamily } from '../../domain/value-objects';
import { RefreshTokenPayload } from '../../domain/types/refresh-token-payload';
import { AuthResponse } from '../../domain/types/auth-tokens.type';
import { CreateUserDto } from '@shared/contracts/user/api/user-api.interface';

import {
  PhoneNumberAlreadyTakenException,
  InvalidCodeException,
} from '../../domain/exceptions/auth.exceptions';

@Injectable()
export class PhoneRegisterRequestUseCase {
  private readonly logger = new Logger(PhoneRegisterRequestUseCase.name);

  constructor(
    private readonly userGateway: IAuthUserGateway,
    private readonly cacheService: ICacheService,
    private readonly passwordService: IPasswordService,
    private readonly akedlyService: IAkedlyService,
  ) {}

  async execute(
    command: {
      phoneNumber: string;
      password: string;
      powSolution: any;
      turnstileToken?: string;
      name?: string;
      email?: string;
      role?: string;
      customerType?: string;
    },
    ipAddress?: string,
  ): Promise<{ message: string; transactionReqID: string }> {
    const { phoneNumber, password, powSolution, turnstileToken, name, email, role, customerType } = command;

    // 1. Check if user already exists with this phone number
    const existingUser = await this.userGateway.findByPhoneNumber(phoneNumber);
    if (existingUser) {
      throw new PhoneNumberAlreadyTakenException();
    }

    // 2. Call Akedly to send OTP
    const akedlyData = await this.akedlyService.sendOtp(
      phoneNumber,
      powSolution,
      turnstileToken || '',
      ipAddress,
    );

    const { transactionReqID } = akedlyData;

    // 3. Hash password and store registration data in short-lived cache (3 mins TTL)
    const passwordHash = await this.passwordService.hash(password);
    const dataKey = `phone_registration_data:${phoneNumber}`;
    await this.cacheService.set(
      dataKey,
      JSON.stringify({
        phoneNumber,
        passwordHash,
        transactionReqID,
        name,
        email,
        role,
        customerType,
      }),
      180, // 3 minutes TTL
    );

    this.logger.log({ phoneNumber, transactionReqID }, `Verification code sent via Akedly for registration`);

    return { message: 'Verification code sent successfully', transactionReqID };
  }
}

@Injectable()
export class PhoneRegisterVerifyUseCase {
  private readonly logger = new Logger(PhoneRegisterVerifyUseCase.name);

  constructor(
    private readonly userGateway: IAuthUserGateway,
    private readonly cacheService: ICacheService,
    private readonly jwtService: IJwtService,
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly akedlyService: IAkedlyService,
  ) {}

  async execute(
    command: { phoneNumber: string; code: string },
    ipAddress?: string,
    browserInfo?: string,
  ): Promise<AuthResponse> {
    const { phoneNumber, code } = command;

    // 1. Retrieve pending registration data
    const dataKey = `phone_registration_data:${phoneNumber}`;
    const cachedData = await this.cacheService.get(dataKey);
    if (!cachedData) {
      throw new InvalidCodeException(); // Registration expired/missing
    }

    const {
      passwordHash,
      transactionReqID,
      name,
      email,
      role,
      customerType,
    } = JSON.parse(cachedData);

    // 2. Verify OTP via Akedly
    const isVerified = await this.akedlyService.verifyOtp(transactionReqID, code);
    if (!isVerified) {
      throw new InvalidCodeException();
    }

    // 3. Create user aggregate
    const user = await this.userGateway.createUser(
      new CreateUserDto({
        email: email || undefined,
        name: name || undefined,
        phoneNumber,
        passwordHash,
        role: role ? (role as UserRole) : UserRole.CUSTOMER,
        customerType: customerType ? (customerType as CustomerType) : CustomerType.CONSUMER,
      }),
    );

    const userId = UserId.fromString(user.id);

    // 4. Verify phone number status
    await this.userGateway.markPhoneAsVerified(userId);

    // 5. Clean up cache
    await this.cacheService.delete(dataKey);

    // 6. Generate access token
    const jti = uuidV4();
    const accessToken = await this.jwtService.signAsyncAccessToken({
      userId: user.id,
      userRole: user.role,
      jti,
    });

    // 7. Generate and persist refresh token
    const tokenFamily = uuidV4();
    const refreshTokenPayload: RefreshTokenPayload = {
      userId: user.id,
      tokenFamily,
    };
    const refreshToken = await this.createRefreshToken(
      refreshTokenPayload,
      browserInfo,
      ipAddress,
    );

    this.logger.log({ userId: user.id }, `Phone-based registration and verification completed for user ${user.id}`);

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
        phoneVerified: true,
        customerId: user.customerId,
        supplierId: user.supplierId,
        type: user.type,
      },
    };
  }

  private async createRefreshToken(
    payload: RefreshTokenPayload,
    browserInfo?: string,
    ipAddress?: string,
  ): Promise<string> {
    const refreshToken = await this.jwtService.signAsyncRefreshToken(payload);

    const userToken = UserToken.create({
      userId: UserId.fromString(payload.userId),
      refreshToken,
      tokenFamily: TokenFamily.fromString(payload.tokenFamily),
      expiresAt: this.jwtService.getRefreshTokenExpirationDate(),
      browserInfo: browserInfo || null,
      ipAddress: ipAddress || null,
    });

    await this.userTokenRepo.save(userToken);

    return refreshToken;
  }
}

