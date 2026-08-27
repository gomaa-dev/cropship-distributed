import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Put,
  Delete,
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

interface MeServiceClient {
  getMe(data: any): Observable<any>;
  meGetReferralLink(data: any): Observable<any>;
  updateMe(data: any): Observable<any>;
  deleteMe(data: any): Observable<any>;
  meChangePassword(data: any): Observable<any>;
}

@ApiTags('User Profile')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('me')
export class MeGatewayController implements OnModuleInit {
  private service: MeServiceClient;

  constructor(@Inject('USER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<MeServiceClient>('UserService');
  }

  @Get('get-me')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get current user profile' })
  async getMe(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.getMe({ userId, ...query }));
  }

  @Get('get-referral-link')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get current user referral link' })
  async getReferralLink(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.meGetReferralLink({ userId, ...query }));
  }

  @Put('update-me')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update own profile' })
  async updateMe(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.updateMe({ userId, ...body }));
  }

  @Delete('delete-me')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete own account' })
  async deleteMe(
    @User('userId') userId: string,
  ) {
    return lastValueFrom(this.service.deleteMe({ userId }));
  }

  @Post('change-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Change own password' })
  async changePassword(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.meChangePassword({ userId, ...body }));
  }
}
