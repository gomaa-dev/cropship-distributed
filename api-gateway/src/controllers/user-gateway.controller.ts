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
import { User } from '@shared/common/decorators/user.decorator';

interface UserServiceClient {
  userRegister(data: any): Observable<any>;
  userUnregister(data: any): Observable<any>;
}

@ApiTags('User Devices')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('user')
export class UserGatewayController implements OnModuleInit {
  private service: UserServiceClient;

  constructor(@Inject('USER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<UserServiceClient>('UserService');
  }

  @Post('register')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Register a device for push notifications' })
  async register(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.userRegister({ userId, ...body }));
  }

  @Post('unregister')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Unregister a device' })
  async unregister(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.userUnregister({ userId, ...body }));
  }
}
