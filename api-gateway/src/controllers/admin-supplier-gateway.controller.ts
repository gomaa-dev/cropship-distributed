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

interface AdminSupplierServiceClient {
  adminSupplierVerifySupplier(data: any): Observable<any>;
  adminSupplierSuspendSupplier(data: any): Observable<any>;
}

@ApiTags('Admin / Suppliers')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-supplier')
export class AdminSupplierGatewayController implements OnModuleInit {
  private service: AdminSupplierServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminSupplierServiceClient>('AdminService');
  }

  @Post('verify-supplier')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify a supplier' })
  async verifySupplier(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminSupplierVerifySupplier({ userId, ...body }));
  }

  @Post('suspend-supplier')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Suspend a supplier (delete)' })
  async suspendSupplier(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminSupplierSuspendSupplier({ userId, ...body }));
  }
}
