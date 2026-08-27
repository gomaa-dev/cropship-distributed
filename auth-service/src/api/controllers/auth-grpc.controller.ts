import { Controller, Logger } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { ForgotPasswordUseCase } from '../../application/use-cases/forgot-password.usecase';
import { LinkSocialProviderUseCase } from '../../application/use-cases/link-social-provider.usecase';
import { LoginUseCase } from '../../application/use-cases/login.usecase';
import { AdminLoginUseCase } from '../../application/use-cases/admin-login.usecase';
import { LogoutAllSessionsUseCase } from '../../application/use-cases/logout-all-sessions.usecase';
import { LogoutUseCase } from '../../application/use-cases/logout.usecase';
import { RefreshTokenUseCase } from '../../application/use-cases/refresh-token.usecase';
import { ResetPasswordUseCase } from '../../application/use-cases/reset-password.usecase';
import { InitiatePhoneUpdateUseCase } from '../../application/use-cases/initiate-phone-update.usecase';
import { CompletePhoneUpdateUseCase } from '../../application/use-cases/complete-phone-update.usecase';
import { SocialLoginUseCase } from '../../application/use-cases/social-login.usecase';
import { UnlinkSocialProviderUseCase } from '../../application/use-cases/unlink-social-provider.usecase';
import { PhoneRegisterRequestUseCase, PhoneRegisterVerifyUseCase } from '../../application/use-cases/phone-register.usecase';
import { IAkedlyService } from '../../application/contracts/akedly.service.interface';

import { AuthResponse, AuthTokens } from '../../domain/types/auth-tokens.type';
import { SocialProviderType } from '../../domain/value-objects/social-provider.vo';
import {
  ForgotPasswordDto,
  LoginDto,
  AdminLoginDto,
  LogoutDto,
  RefreshTokenDto,
  ResetPasswordDto,
  ResetPasswordBodyDto,
  SendPhoneVerificationDto,
  VerifyPhoneDto,
  PhoneRegisterRequestDto,
  PhoneRegisterVerifyDto,
  SendOtpDto,
  VerifyOtpDto,
} from '@shared/dtos/auth';
import { SocialAuthRequestDto } from '@shared/dtos/auth/social-auth.dto';

export interface UnlinkSocialPayload {
  userId: string;
  provider: string;
}

export interface UserContextPayload {
  userId: string;
}

/** User authentication gRPC endpoints with strict DTO typing */
@Controller()
export class AuthGrpcController {
  protected readonly logger = new Logger(AuthGrpcController.name);

  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly adminLoginUseCase: AdminLoginUseCase,
    private readonly socialLoginUseCase: SocialLoginUseCase,
    private readonly linkSocialUseCase: LinkSocialProviderUseCase,
    private readonly unlinkSocialUseCase: UnlinkSocialProviderUseCase,
    private readonly logoutUseCase: LogoutUseCase,
    private readonly logoutAllUseCase: LogoutAllSessionsUseCase,
    private readonly resetPasswordUseCase: ResetPasswordUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
    private readonly forgotPasswordUseCase: ForgotPasswordUseCase,
    private readonly initiatePhoneUpdateUseCase: InitiatePhoneUpdateUseCase,
    private readonly completePhoneUpdateUseCase: CompletePhoneUpdateUseCase,
    private readonly phoneRegisterRequestUseCase: PhoneRegisterRequestUseCase,
    private readonly phoneRegisterVerifyUseCase: PhoneRegisterVerifyUseCase,
    private readonly akedlyService: IAkedlyService,
  ) {}

  @GrpcMethod('AuthService', 'AuthPhoneRegisterRequest')
  async phoneRegisterRequest(data: PhoneRegisterRequestDto): Promise<{ message: string }> {
    return this.phoneRegisterRequestUseCase.execute(data, data.ipAddress ?? '');
  }

  @GrpcMethod('AuthService', 'AuthPhoneRegisterVerify')
  async phoneRegisterVerify(data: PhoneRegisterVerifyDto): Promise<AuthResponse> {
    return this.phoneRegisterVerifyUseCase.execute(
      data,
      data.ipAddress ?? '',
      data.browserInfo ?? '',
    );
  }

  /** Authenticates the User */
  @GrpcMethod('AuthService', 'AuthLogin')
  async login(data: LoginDto): Promise<AuthResponse> {
    return this.loginUseCase.execute({
      phoneNumber: data.phoneNumber,
      password: data.password,
      tokenFamily: data.tokenFamily ?? null,
      browserInfo: data.browserInfo ?? '',
      ipAddress: data.ipAddress ?? '',
    });
  }

  /** Authenticates the Admin */
  @GrpcMethod('AuthService', 'AuthAdminLogin')
  async adminLogin(data: AdminLoginDto): Promise<AuthTokens> {
    return this.adminLoginUseCase.execute({
      phoneNumber: data.phoneNumber,
      password: data.password,
      tokenFamily: data.tokenFamily ?? null,
      browserInfo: data.browserInfo ?? '',
      ipAddress: data.ipAddress ?? '',
    });
  }

  @GrpcMethod('AuthService', 'AuthSocialLogin')
  async socialLogin(data: SocialAuthRequestDto): Promise<AuthResponse> {
    return this.socialLoginUseCase.execute({
      idToken: data.idToken,
      browserInfo: data.browserInfo ?? '',
      ipAddress: data.ipAddress ?? '',
    });
  }

  @GrpcMethod('AuthService', 'LinkSocial')
  async linkSocial(data: SocialAuthRequestDto & UserContextPayload): Promise<{ message: string }> {
    await this.linkSocialUseCase.execute({
      userId: UserId.fromString(data.userId),
      idToken: data.idToken,
    });
    return { message: 'Social account linked successfully' };
  }

  @GrpcMethod('AuthService', 'UnlinkSocial')
  async unlinkSocial(data: UnlinkSocialPayload): Promise<{ message: string }> {
    await this.unlinkSocialUseCase.execute({
      userId: UserId.fromString(data.userId),
      providerType: SocialProviderType.fromString(data.provider),
    });
    return { message: 'Social account unlinked successfully' };
  }

  /** Refreshes the user token for silent authentication */
  @GrpcMethod('AuthService', 'RefreshToken')
  async refreshToken(data: RefreshTokenDto): Promise<AuthTokens> {
    return this.refreshTokenUseCase.execute({
      refreshToken: data.refreshToken,
      browserInfo: data.browserInfo ?? '',
      ipAddress: data.ipAddress ?? '',
    });
  }

  /** Logs out the User from the current session */
  @GrpcMethod('AuthService', 'Logout')
  async logout(data: LogoutDto): Promise<void> {
    await this.logoutUseCase.execute({ refreshToken: data.refreshToken });
  }

  /** Logs out the User from all sessions */
  @GrpcMethod('AuthService', 'LogoutAll')
  async logoutAll(data: UserContextPayload): Promise<void> {
    await this.logoutAllUseCase.execute({ userId: data.userId });
  }

  /** Initiates password reset process using OTP */
  @GrpcMethod('AuthService', 'ForgotPassword')
  async forgotPassword(data: ForgotPasswordDto): Promise<{ message: string; transactionReqID: string }> {
    return this.forgotPasswordUseCase.execute(data, data.ipAddress ?? '');
  }

  /** Resets user password using verification code (OTP) */
  @GrpcMethod('AuthService', 'ResetPassword')
  async resetPassword(data: ResetPasswordDto): Promise<{ message: string }> {
    await this.resetPasswordUseCase.execute(
      {
        phoneNumber: data.phoneNumber,
        code: data.code,
        newPassword: data.newPassword,
      },
      data.ipAddress ?? '',
    );
    return { message: 'Password reset successfully' };
  }

  /** Resets user password using reset token */
  @GrpcMethod('AuthService', 'ResetPasswordWithToken')
  async resetPasswordWithToken(data: ResetPasswordBodyDto & { token?: string }): Promise<{ message: string }> {
    await this.resetPasswordUseCase.execute(
      {
        token: data.token ?? '',
        newPassword: data.newPassword,
      },
      data.ipAddress ?? '',
    );
    return { message: 'Password reset successfully' };
  }

  /** Sends SMS verification code to phone number */
  @GrpcMethod('AuthService', 'SendPhoneVerification')
  async sendPhoneVerification(data: SendPhoneVerificationDto & UserContextPayload): Promise<{ message: string }> {
    await this.initiatePhoneUpdateUseCase.execute(UserId.fromString(data.userId), data.phoneNumber);
    return { message: 'Verification code sent to your phone' };
  }

  /** Verifies phone number using verification code */
  @GrpcMethod('AuthService', 'VerifyPhone')
  async verifyPhone(data: VerifyPhoneDto & UserContextPayload): Promise<{ message: string }> {
    await this.completePhoneUpdateUseCase.execute(UserId.fromString(data.userId), data.code);
    return { message: 'Phone number verified successfully' };
  }

  @GrpcMethod('AuthService', 'GetChallenge')
  async getChallenge() {
    return this.akedlyService.getChallenge();
  }

  @GrpcMethod('AuthService', 'SendOtp')
  async sendOtp(data: SendOtpDto) {
    return this.akedlyService.sendOtp(
      data.phoneNumber,
      data.powSolution,
      data.turnstileToken,
      data.ipAddress ?? '',
    );
  }

  @GrpcMethod('AuthService', 'VerifyOtp')
  async verifyOtp(data: VerifyOtpDto) {
    const verified = await this.akedlyService.verifyOtp(data.transactionReqID, data.otp);
    return { verified };
  }
}
