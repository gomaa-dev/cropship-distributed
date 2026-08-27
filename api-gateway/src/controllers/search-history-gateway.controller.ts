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

interface SearchHistoryServiceClient {
  searchHistoryGetHistory(data: any): Observable<any>;
  searchHistoryClearHistory(data: any): Observable<any>;
}

@ApiTags('Search History')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('search-history')
export class SearchHistoryGatewayController implements OnModuleInit {
  private service: SearchHistoryServiceClient;

  constructor(@Inject('SEARCH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<SearchHistoryServiceClient>('SearchService');
  }

  @Get('get-history')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get user search history' })
  async getHistory(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.searchHistoryGetHistory({ userId, ...query }));
  }

  @Post('clear-history')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Clear user search history' })
  async clearHistory(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.searchHistoryClearHistory({ userId, ...body }));
  }
}
