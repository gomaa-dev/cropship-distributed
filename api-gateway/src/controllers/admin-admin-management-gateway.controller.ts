import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Put,
  Post,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface AdminAdminManagementServiceClient {
  adminAdminManagementGetMe(data: any): Observable<any>;
  adminAdminManagementUpdateMe(data: any): Observable<any>;
  adminAdminManagementGetAdmins(data: any): Observable<any>;
  adminAdminManagementCreateAdmin(data: any): Observable<any>;
  adminAdminManagementGetAdminById(data: any): Observable<any>;
  adminAdminManagementUpdateProfile(data: any): Observable<any>;
  adminAdminManagementUpdateOrganization(data: any): Observable<any>;
  adminAdminManagementChangeRole(data: any): Observable<any>;
  adminAdminManagementUpdatePermissions(data: any): Observable<any>;
  adminAdminManagementActivateAdmin(data: any): Observable<any>;
  adminAdminManagementDeactivateAdmin(data: any): Observable<any>;
  adminAdminManagementForceLogout(data: any): Observable<any>;
  adminAdminManagementResetPassword(data: any): Observable<any>;
  adminAdminManagementGetSubordinates(data: any): Observable<any>;
  adminAdminManagementGetCases(data: any): Observable<any>;
  adminAdminManagementGetAdminActions(data: any): Observable<any>;
}

@ApiTags('Admin / Admin Management')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-admin-management')
export class AdminAdminManagementGatewayController implements OnModuleInit {
  private service: AdminAdminManagementServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminAdminManagementServiceClient>('AdminService');
  }

  @Get('get-me')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get logged in admin profile' })
  async getMe(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementGetMe({ userId, ...query }));
  }

  @Put('update-me')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update logged in admin profile' })
  async updateMe(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementUpdateMe({ userId, ...body }));
  }

  @Get('get-admins')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all admin accounts' })
  async getAdmins(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementGetAdmins({ ...query }));
  }

  @Post('create-admin')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new admin account' })
  async createAdmin(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementCreateAdmin({ ...body }));
  }

  @Get('get-admin-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get admin details' })
  async getAdminById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementGetAdminById({ ...query }));
  }

  @Put('update-profile')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update admin profile details' })
  async updateProfile(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementUpdateProfile({ ...body }));
  }

  @Put('update-organization')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update admin organization structure' })
  async updateOrganization(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementUpdateOrganization({ ...body }));
  }

  @Post('change-role')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Change admin role' })
  async changeRole(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementChangeRole({ ...body }));
  }

  @Put('update-permissions')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update admin permissions' })
  async updatePermissions(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementUpdatePermissions({ ...body }));
  }

  @Post('activate-admin')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Activate a deactivated admin account' })
  async activateAdmin(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementActivateAdmin({ ...body }));
  }

  @Post('deactivate-admin')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deactivate an admin account' })
  async deactivateAdmin(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementDeactivateAdmin({ ...body }));
  }

  @Post('force-logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Force logout admin sessions' })
  async forceLogout(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementForceLogout({ ...body }));
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset admin password' })
  async resetPassword(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementResetPassword({ ...body }));
  }

  @Get('get-subordinates')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get admin subordinates' })
  async getSubordinates(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementGetSubordinates({ ...query }));
  }

  @Get('get-cases')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get admin assigned cases' })
  async getCases(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementGetCases({ ...query }));
  }

  @Get('get-admin-actions')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get admin action history' })
  async getAdminActions(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminAdminManagementGetAdminActions({ ...query }));
  }
}
