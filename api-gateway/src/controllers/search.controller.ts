import { Controller, Post, Get, Put, Delete, Body, Param, Inject, OnModuleInit, Query } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('search')
export class SearchController implements OnModuleInit {
  private searchService: any;

  constructor(@Inject('SEARCH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.searchService = this.client.getService<any>('SearchService');
  }

  @Post('products')
  searchProducts(@Body() body: any): Observable<any> {
    return this.searchService.searchProducts(body);
  }

  @Post('autocomplete')
  autocomplete(@Body() body: any): Observable<any> {
    return this.searchService.autocomplete(body);
  }

  @Get('history/:userId')
  getSearchHistory(@Param('userId') userId: string): Observable<any> {
    return this.searchService.getSearchHistory({ id: userId });
  }

  @Delete('history/:userId')
  clearSearchHistory(@Param('userId') userId: string): Observable<any> {
    return this.searchService.clearSearchHistory({ id: userId });
  }

  @Get('popular')
  getPopularSearches(): Observable<any> {
    return this.searchService.getPopularSearches({});
  }

  @Post('alerts')
  createStockAlert(@Body() body: any): Observable<any> {
    return this.searchService.createStockAlert(body);
  }

  @Delete('alerts/:id')
  deleteStockAlert(@Param('id') id: string): Observable<any> {
    return this.searchService.deleteStockAlert({ id });
  }

  @Get('alerts/:userId')
  listStockAlerts(@Param('userId') userId: string): Observable<any> {
    return this.searchService.listStockAlerts({ id: userId });
  }
}
