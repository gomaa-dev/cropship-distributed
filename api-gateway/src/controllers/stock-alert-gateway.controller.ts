import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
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

interface StockAlertServiceClient {
  stockAlertCreate(data: any): Observable<any>;
  stockAlertList(data: any): Observable<any>;
  stockAlertDelete(data: any): Observable<any>;
}

@ApiTags('Stock Alerts')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('stock-alert')
export class StockAlertGatewayController implements OnModuleInit {
  private service: StockAlertServiceClient;

  constructor(@Inject('SEARCH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<StockAlertServiceClient>('SearchService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a stock alert' })
  async create(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.stockAlertCreate({ userId, ...body }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List user stock alerts' })
  async list(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.stockAlertList({ userId, ...query }));
  }

  @Delete('delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a stock alert' })
  async delete(
    @User('userId') userId: string,
  ) {
    return lastValueFrom(this.service.stockAlertDelete({ userId }));
  }
}
