import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Get,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface AdminUserManagementServiceClient {
  adminUserManagementCreateUser(data: any): Observable<any>;
  adminUserManagementListUsers(data: any): Observable<any>;
  adminUserManagementGetUserById(data: any): Observable<any>;
  adminUserManagementGetAuditLog(data: any): Observable<any>;
  adminUserManagementGetSessions(data: any): Observable<any>;
  adminUserManagementGetActivity(data: any): Observable<any>;
  adminUserManagementAdminUpdateUserById(data: any): Observable<any>;
  adminUserManagementAdminDeleteUserById(data: any): Observable<any>;
  adminUserManagementDeactivateUserById(data: any): Observable<any>;
  adminUserManagementRestoreDeletedUserById(data: any): Observable<any>;
  adminUserManagementActivateUserById(data: any): Observable<any>;
  adminUserManagementUnlockUserById(data: any): Observable<any>;
  adminUserManagementVerifyEmailById(data: any): Observable<any>;
  adminUserManagementVerifyPhoneById(data: any): Observable<any>;
  adminUserManagementForceLogout(data: any): Observable<any>;
  adminUserManagementResetUserPassword(data: any): Observable<any>;
}

@ApiTags('Admin / User Management')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-user-management')
export class AdminUserManagementGatewayController implements OnModuleInit {
  private service: AdminUserManagementServiceClient;

  constructor(@Inject('USER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminUserManagementServiceClient>('UserService');
  }

  @Post('create-user')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Admin Create a new user',
    description: 'Creates a new user account. Email must be unique.',
  })
  async createUser(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementCreateUser({ ...body }));
  }

  @Get('list-users')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin List users' })
  async listUsers(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementListUsers({ ...query }));
  }

  @Get('get-user-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin Get user by ID' })
  async getUserById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementGetUserById({ ...query }));
  }

  @Get('get-audit-log')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin Get user audit log' })
  async getAuditLog(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementGetAuditLog({ ...query }));
  }

  @Get('get-sessions')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin Get user active sessions' })
  async getSessions(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementGetSessions({ ...query }));
  }

  @Get('get-activity')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin Get user activity history' })
  async getActivity(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementGetActivity({ ...query }));
  }

  @Post('admin-update-user-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin Update user by ID' })
  async adminUpdateUserById(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementAdminUpdateUserById({ adminId, ...body }));
  }

  @Post('admin-delete-user-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin delete user by ID' })
  async adminDeleteUserById(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementAdminDeleteUserById({ adminId, ...body }));
  }

  @Post('deactivate-user-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin deactivate user by ID' })
  async deactivateUserById(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementDeactivateUserById({ adminId, ...body }));
  }

  @Post('restore-deleted-user-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin restore deleted user' })
  async restoreDeletedUserById(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementRestoreDeletedUserById({ adminId, ...body }));
  }

  @Post('activate-user-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin activate deactivated user' })
  async activateUserById(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementActivateUserById({ ...body }));
  }

  @Post('unlock-user-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin unlock locked user account' })
  async unlockUserById(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementUnlockUserById({ ...body }));
  }

  @Post('verify-email-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin manually verify user email' })
  async verifyEmailById(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementVerifyEmailById({ adminId, ...body }));
  }

  @Post('verify-phone-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin manually verify user phone' })
  async verifyPhoneById(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementVerifyPhoneById({ adminId, ...body }));
  }

  @Post('force-logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin force logout all user sessions' })
  async forceLogout(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementForceLogout({ adminId, ...body }));
  }

  @Post('reset-user-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin reset user password' })
  async resetUserPassword(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUserManagementResetUserPassword({ adminId, ...body }));
  }
}
