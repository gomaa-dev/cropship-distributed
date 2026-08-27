import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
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

interface SearchServiceClient {
  searchProducts(data: any): Observable<any>;
  searchAutocomplete(data: any): Observable<any>;
  getPopularSearches(data: any): Observable<any>;
}

@ApiTags('Search')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('search')
export class SearchGatewayController implements OnModuleInit {
  private service: SearchServiceClient;

  constructor(@Inject('SEARCH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<SearchServiceClient>('SearchService');
  }

  @Get('search-products')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Search products' })
  async searchProducts(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.searchProducts({ userId, ...query }));
  }

  @Post('autocomplete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get product autocomplete suggestions' })
  async autocomplete(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.searchAutocomplete({ ...body }));
  }

  @Get('get-popular-searches')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get popular searches' })
  async getPopularSearches(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.getPopularSearches({ ...query }));
  }
}
