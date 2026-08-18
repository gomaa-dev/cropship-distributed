import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { LoginUseCase } from '../../application/use-cases/login.usecase';
import { AdminLoginUseCase } from '../../application/use-cases/admin-login.usecase';
import { LogoutUseCase } from '../../application/use-cases/logout.usecase';
import { LogoutAllSessionsUseCase } from '../../application/use-cases/logout-all-sessions.usecase';
import { RefreshTokenUseCase } from '../../application/use-cases/refresh-token.usecase';
import { ChangePasswordUseCase } from '../../application/use-cases/change-password.usecase';
import { ForgotPasswordUseCase } from '../../application/use-cases/forgot-password.usecase';
import { ResetPasswordUseCase } from '../../application/use-cases/reset-password.usecase';
import { SocialLoginUseCase } from '../../application/use-cases/social-login.usecase';
import { LinkSocialProviderUseCase } from '../../application/use-cases/link-social-provider.usecase';
import { UnlinkSocialProviderUseCase } from '../../application/use-cases/unlink-social-provider.usecase';
import { PhoneRegisterRequestUseCase } from '../../application/use-cases/phone-register.usecase';
import { InitiatePhoneUpdateUseCase } from '../../application/use-cases/initiate-phone-update.usecase';
import { CompletePhoneUpdateUseCase } from '../../application/use-cases/complete-phone-update.usecase';
import { FirebaseVerifyTokenUseCase } from '../../application/use-cases/firebase-verify-token.usecase';

@Controller()
export class AuthGrpcController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly adminLoginUseCase: AdminLoginUseCase,
    private readonly logoutUseCase: LogoutUseCase,
    private readonly logoutAllSessionsUseCase: LogoutAllSessionsUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
    private readonly changePasswordUseCase: ChangePasswordUseCase,
    private readonly forgotPasswordUseCase: ForgotPasswordUseCase,
    private readonly resetPasswordUseCase: ResetPasswordUseCase,
    private readonly socialLoginUseCase: SocialLoginUseCase,
    private readonly linkSocialProviderUseCase: LinkSocialProviderUseCase,
    private readonly unlinkSocialProviderUseCase: UnlinkSocialProviderUseCase,
    private readonly phoneRegisterRequestUseCase: PhoneRegisterRequestUseCase,
    private readonly initiatePhoneUpdateUseCase: InitiatePhoneUpdateUseCase,
    private readonly completePhoneUpdateUseCase: CompletePhoneUpdateUseCase,
    private readonly firebaseVerifyTokenUseCase: FirebaseVerifyTokenUseCase,
  ) {}

  @GrpcMethod('AuthService', 'Login')
  async login(data: any) {
    const result = await this.loginUseCase.execute({ phoneNumber: data.phone || data.email, password: data.password, browserInfo: data.device_info, ipAddress: data.ip_address, tokenFamily: null });
    return {
      access_token: result.accessToken,
      refresh_token: result.refreshToken,
      user_id: result.user?.id || (result as any).admin?.id || (result as any).userId,
    };
  }

  @GrpcMethod('AuthService', 'AdminLogin')
  async adminLogin(data: any) {
    const result = await this.adminLoginUseCase.execute({ phoneNumber: data.phone || data.email, password: data.password, browserInfo: data.device_info, ipAddress: data.ip_address, tokenFamily: null });
    return {
      access_token: result.accessToken,
      refresh_token: result.refreshToken,
      user_id: (result as any).adminId || (result as any).userId || '',
    };
  }

  @GrpcMethod('AuthService', 'Logout')
  async logout(data: any) {
    await this.logoutUseCase.execute({ refreshToken: data.refresh_token });
    return {};
  }

  @GrpcMethod('AuthService', 'LogoutAllSessions')
  async logoutAllSessions(data: any) {
    await this.logoutAllSessionsUseCase.execute({ userId: data.user_id, revocationReason: 'User requested' });
    return {};
  }

  @GrpcMethod('AuthService', 'RefreshToken')
  async refreshToken(data: any) {
    const result = await this.refreshTokenUseCase.execute({ refreshToken: data.refresh_token, browserInfo: data.device_info, ipAddress: data.ip_address });
    return {
      access_token: result.accessToken,
      refresh_token: result.refreshToken,
      user_id: (result as any).user?.id || (result as any).admin?.id || (result as any).userId,
    };
  }

  @GrpcMethod('AuthService', 'ChangePassword')
  async changePassword(data: any) {
    await this.changePasswordUseCase.execute({ userId: data.user_id, currentPassword: data.old_password, newPassword: data.new_password });
    return {};
  }

  @GrpcMethod('AuthService', 'SocialLogin')
  async socialLogin(data: any) {
    const result = await this.socialLoginUseCase.execute({ idToken: data.token, ipAddress: data.ip_address, browserInfo: data.device_info });
    return {
      access_token: result.accessToken,
      refresh_token: result.refreshToken,
      user_id: result.user?.id || (result as any).admin?.id || (result as any).userId,
    };
  }

  @GrpcMethod('AuthService', 'LinkSocialProvider')
  async linkSocialProvider(data: any) {
    await this.linkSocialProviderUseCase.execute({ userId: data.user_id, idToken: data.token });
    return {};
  }

  @GrpcMethod('AuthService', 'PhoneRegister')
  async phoneRegister(data: any) {
    const result = await this.phoneRegisterRequestUseCase.execute({ phoneNumber: data.phone, password: data.password, powSolution: null } as any);
    return {
      access_token: (result as any).accessToken || '',
      refresh_token: (result as any).refreshToken || '',
      user_id: (result as any).user?.id || (result as any).admin?.id || (result as any).userId || '',
    };
  }

  @GrpcMethod('AuthService', 'InitiatePhoneUpdate')
  async initiatePhoneUpdate(data: any) {
    await this.initiatePhoneUpdateUseCase.execute(data.user_id as any, data.new_phone);
    return {};
  }

  @GrpcMethod('AuthService', 'FirebaseVerifyToken')
  async firebaseVerifyToken(data: any) {
    const result = await this.firebaseVerifyTokenUseCase.execute(data.id_token);
    return {
      access_token: (result as any).accessToken || '',
      refresh_token: (result as any).refreshToken || '',
      user_id: (result as any).userId || '',
    };
  }
}




