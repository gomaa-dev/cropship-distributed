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

interface CategoryServiceClient {
  categoryCreate(data: any): Observable<any>;
  categoryList(data: any): Observable<any>;
  categoryListRoot(data: any): Observable<any>;
  categoryListWithProductCount(data: any): Observable<any>;
  categoryFindBySlug(data: any): Observable<any>;
  categoryFindChildren(data: any): Observable<any>;
  categoryFindById(data: any): Observable<any>;
  categoryUpdate(data: any): Observable<any>;
  categoryDelete(data: any): Observable<any>;
}

@ApiTags('Category')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('category')
export class CategoryGatewayController implements OnModuleInit {
  private service: CategoryServiceClient;

  constructor(@Inject('PRODUCT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<CategoryServiceClient>('ProductService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Create a new category (Admin only)',
    description: 'Creates a new product category.',
  })
  async create(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.categoryCreate({ ...body }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List all categories',
    description: 'Returns a paginated list of categories with optional filters.',
  })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.categoryList({ ...query }));
  }

  @Get('list-root')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List root categories',
    description: 'Returns a list of root categories (categories without a parent).',
  })
  async listRoot(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.categoryListRoot({ ...query }));
  }

  @Get('list-with-product-count')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List all categories with product count (Admin only)',
    description: 'Returns a paginated list of categories with product counts.',
  })
  async listWithProductCount(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.categoryListWithProductCount({ ...query }));
  }

  @Get('find-by-slug')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get category by slug',
    description: 'Returns a category by its unique slug.',
  })
  async findBySlug(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.categoryFindBySlug({ ...query }));
  }

  @Get('find-children')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get child categories',
    description: 'Returns all child categories of a specific category.',
  })
  async findChildren(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.categoryFindChildren({ ...query }));
  }

  @Get('find-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get category by ID',
    description: 'Returns a category by its unique identifier.',
  })
  async findById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.categoryFindById({ ...query }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update a category (Admin only)',
    description: 'Updates an existing category by ID.',
  })
  async update(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.categoryUpdate({ ...body }));
  }

  @Delete('delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete a category (Admin only)',
    description: 'Deletes an existing category by ID.',
  })
  async delete(
  ) {
    return lastValueFrom(this.service.categoryDelete({}));
  }
}
