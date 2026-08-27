import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Put,
  Get,
  Delete,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface SupplierServiceClient {
  supplierCreateFarmer(data: any): Observable<any>;
  supplierCreateWholesaler(data: any): Observable<any>;
  supplierVerify(data: any): Observable<any>;
  supplierUpdate(data: any): Observable<any>;
  supplierFindById(data: any): Observable<any>;
  supplierList(data: any): Observable<any>;
  supplierDelete(data: any): Observable<any>;
}

@ApiTags('Supplier')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('supplier')
export class SupplierGatewayController implements OnModuleInit {
  private service: SupplierServiceClient;

  constructor(@Inject('SUPPLIER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<SupplierServiceClient>('SupplierService');
  }

  @Post('create-farmer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Register as a Farmer supplier' })
  async createFarmer(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.supplierCreateFarmer({ userId, ...body }));
  }

  @Post('create-wholesaler')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Register as a Wholesaler supplier' })
  async createWholesaler(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.supplierCreateWholesaler({ userId, ...body }));
  }

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify or revoke supplier verification (Admin only)' })
  async verify(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.supplierVerify({ userId, ...body }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update supplier profile' })
  async update(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.supplierUpdate({ userId, ...body }));
  }

  @Get('find-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get supplier by ID' })
  async findById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.supplierFindById({ ...query }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List suppliers with filters' })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.supplierList({ ...query }));
  }

  @Delete('delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Soft delete supplier profile' })
  async delete(
    @User('userId') userId: string,
  ) {
    return lastValueFrom(this.service.supplierDelete({ userId }));
  }
}
