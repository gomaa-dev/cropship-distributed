import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Get,
  Put,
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

interface ProductServiceClient {
  productCreate(data: any): Observable<any>;
  productList(data: any): Observable<any>;
  productGetMostSelling(data: any): Observable<any>;
  productFindById(data: any): Observable<any>;
  productUpdate(data: any): Observable<any>;
  productDelete(data: any): Observable<any>;
}

@ApiTags('Product')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('product')
export class ProductGatewayController implements OnModuleInit {
  private service: ProductServiceClient;

  constructor(@Inject('PRODUCT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<ProductServiceClient>('ProductService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Create a new product',
    description: 'Creates a new product with the provided information.',
  })
  async create(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.productCreate({ ...body }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List products',
    description: 'Retrieves a paginated list of products with optional filters.',
  })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.productList({ ...query }));
  }

  @Get('get-most-selling')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get most selling products',
    description: 'Retrieves a list of products ranked by sales volume.',
  })
  async getMostSelling(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.productGetMostSelling({ ...query }));
  }

  @Get('find-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get product by ID',
    description: 'Retrieves a product by its unique identifier.',
  })
  async findById(
    @User('userId') adminId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.productFindById({ adminId, ...query }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update a product',
    description: 'Updates an existing product with the provided information.',
  })
  async update(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.productUpdate({ adminId, ...body }));
  }

  @Delete('delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete a product',
    description: 'Performs a soft-delete on an existing product.',
  })
  async delete(
    @User('userId') adminId: string,
  ) {
    return lastValueFrom(this.service.productDelete({ adminId }));
  }
}
