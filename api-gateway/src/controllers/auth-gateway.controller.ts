import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface AuthServiceClient {
  authPhoneRegisterRequest(data: any): Observable<any>;
  authPhoneRegisterVerify(data: any): Observable<any>;
  authLogin(data: any): Observable<any>;
  authAdminLogin(data: any): Observable<any>;
  authSocialLogin(data: any): Observable<any>;
}

@ApiTags('authentication')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('auth')
export class AuthGatewayController implements OnModuleInit {
  private service: AuthServiceClient;

  constructor(@Inject('AUTH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AuthServiceClient>('AuthService');
  }

  @Post('phone-register-request')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'User phone registration request' })
  async phoneRegisterRequest(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.authPhoneRegisterRequest({ ...body }));
  }

  @Post('phone-register-verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'User phone registration verify' })
  async phoneRegisterVerify(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.authPhoneRegisterVerify({ ...body }));
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'User login' })
  async login(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.authLogin({ ...body }));
  }

  @Post('admin-login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin login' })
  async adminLogin(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.authAdminLogin({ ...body }));
  }

  @Post('social-login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Social login (Google/Facebook)' })
  async socialLogin(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.authSocialLogin({ ...body }));
  }
}
