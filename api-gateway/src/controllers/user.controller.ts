import { Controller, Post, Get, Put, Delete, Body, Param, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('users')
export class UserController implements OnModuleInit {
  private userService: any;

  constructor(@Inject('USER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.userService = this.client.getService<any>('UserService');
  }

  @Post()
  createUser(@Body() body: any): Observable<any> {
    return this.userService.createUser(body);
  }

  @Get(':id')
  findUserById(@Param('id') id: string): Observable<any> {
    return this.userService.findUserById({ id });
  }

  @Put()
  updateUserProfile(@Body() body: any): Observable<any> {
    return this.userService.updateUserProfile(body);
  }

  @Post(':id/activate')
  activateUser(@Param('id') id: string): Observable<any> {
    return this.userService.activateUser({ id });
  }

  @Post('deactivate')
  deactivateUser(@Body() body: any): Observable<any> {
    return this.userService.deactivateUser(body);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string): Observable<any> {
    return this.userService.deleteUser({ id });
  }

  @Post(':id/restore')
  restoreDeletedUser(@Param('id') id: string): Observable<any> {
    return this.userService.restoreDeletedUser({ id });
  }

  @Post(':id/force-logout')
  forceLogoutUser(@Param('id') id: string): Observable<any> {
    return this.userService.forceLogoutUser({ id });
  }

  @Post('devices')
  registerDevice(@Body() body: any): Observable<any> {
    return this.userService.registerDevice(body);
  }

  @Post('devices/deactivate')
  deactivateDevice(@Body() body: any): Observable<any> {
    return this.userService.deactivateDevice(body);
  }

  // Admin operations
  @Put('admin/update')
  adminUpdateUser(@Body() body: any): Observable<any> {
    return this.userService.adminUpdateUser(body);
  }

  @Post('admin/reset-password')
  adminResetUserPassword(@Body() body: any): Observable<any> {
    return this.userService.adminResetUserPassword(body);
  }

  @Post('admin/:id/unlock')
  adminUnlockUser(@Param('id') id: string): Observable<any> {
    return this.userService.adminUnlockUser({ id });
  }

  @Post('admin/:id/verify-email')
  adminVerifyEmail(@Param('id') id: string): Observable<any> {
    return this.userService.adminVerifyEmail({ id });
  }

  @Post('admin/:id/verify-phone')
  adminVerifyPhone(@Param('id') id: string): Observable<any> {
    return this.userService.adminVerifyPhone({ id });
  }

  @Delete('admin/:id')
  adminDeleteUser(@Param('id') id: string): Observable<any> {
    return this.userService.adminDeleteUser({ id });
  }
}
