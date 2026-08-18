import { Controller, Post, Body, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('auth')
export class AuthController implements OnModuleInit {
  private authService: any;

  constructor(@Inject('AUTH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.authService = this.client.getService<any>('AuthService');
  }

  @Post('login')
  login(@Body() body: any): Observable<any> {
    return this.authService.login(body);
  }

  @Post('admin/login')
  adminLogin(@Body() body: any): Observable<any> {
    return this.authService.adminLogin(body);
  }

  @Post('logout')
  logout(@Body() body: any): Observable<any> {
    return this.authService.logout(body);
  }

  @Post('logout-all')
  logoutAllSessions(@Body() body: any): Observable<any> {
    return this.authService.logoutAllSessions(body);
  }

  @Post('refresh-token')
  refreshToken(@Body() body: any): Observable<any> {
    return this.authService.refreshToken(body);
  }

  @Post('change-password')
  changePassword(@Body() body: any): Observable<any> {
    return this.authService.changePassword(body);
  }

  @Post('forgot-password')
  forgotPassword(@Body() body: any): Observable<any> {
    return this.authService.forgotPassword(body);
  }

  @Post('reset-password')
  resetPassword(@Body() body: any): Observable<any> {
    return this.authService.resetPassword(body);
  }

  @Post('social-login')
  socialLogin(@Body() body: any): Observable<any> {
    return this.authService.socialLogin(body);
  }

  @Post('link-social')
  linkSocialProvider(@Body() body: any): Observable<any> {
    return this.authService.linkSocialProvider(body);
  }

  @Post('unlink-social')
  unlinkSocialProvider(@Body() body: any): Observable<any> {
    return this.authService.unlinkSocialProvider(body);
  }

  @Post('phone-register')
  phoneRegister(@Body() body: any): Observable<any> {
    return this.authService.phoneRegister(body);
  }

  @Post('phone-update/initiate')
  initiatePhoneUpdate(@Body() body: any): Observable<any> {
    return this.authService.initiatePhoneUpdate(body);
  }

  @Post('phone-update/complete')
  completePhoneUpdate(@Body() body: any): Observable<any> {
    return this.authService.completePhoneUpdate(body);
  }

  @Post('firebase-verify')
  firebaseVerifyToken(@Body() body: any): Observable<any> {
    return this.authService.firebaseVerifyToken(body);
  }
}
