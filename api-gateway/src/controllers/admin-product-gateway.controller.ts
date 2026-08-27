import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Post,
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

interface AdminProductServiceClient {
  adminProductList(data: any): Observable<any>;
  adminProductFindById(data: any): Observable<any>;
  adminProductSetDiscount(data: any): Observable<any>;
  adminProductRemoveDiscount(data: any): Observable<any>;
}

@ApiTags('Admin / Product Management')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-product')
export class AdminProductGatewayController implements OnModuleInit {
  private service: AdminProductServiceClient;

  constructor(@Inject('PRODUCT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminProductServiceClient>('ProductService');
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List products (Admin)',
    description: 'Retrieves a paginated list of products for administrative management.',
  })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminProductList({ ...query }));
  }

  @Get('find-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get product by ID (Admin)',
    description: 'Retrieves a product by its unique identifier for administrative purposes.',
  })
  async findById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminProductFindById({ ...query }));
  }

  @Post('set-discount')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Set product discount',
    description: 'Sets or updates a discount for a specific product.',
  })
  async setDiscount(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminProductSetDiscount({ adminId, ...body }));
  }

  @Delete('remove-discount')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Remove product discount',
    description: 'Removes the discount from a specific product.',
  })
  async removeDiscount(
    @User('userId') adminId: string,
  ) {
    return lastValueFrom(this.service.adminProductRemoveDiscount({ adminId }));
  }
}
