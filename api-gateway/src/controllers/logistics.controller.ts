import { Controller, Post, Get, Put, Delete, Body, Param, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('logistics')
export class LogisticsController implements OnModuleInit {
  private logisticsService: any;

  constructor(@Inject('LOGISTICS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.logisticsService = this.client.getService<any>('LogisticsService');
  }

  @Post('drivers')
  createDriver(@Body() body: any): Observable<any> {
    return this.logisticsService.createDriver(body);
  }

  @Put('drivers/status')
  updateDriverStatus(@Body() body: any): Observable<any> {
    return this.logisticsService.updateDriverStatus(body);
  }

  @Post('drivers/assign')
  assignDriver(@Body() body: any): Observable<any> {
    return this.logisticsService.assignDriver(body);
  }

  @Put('couriers/location')
  updateCourierLocation(@Body() body: any): Observable<any> {
    return this.logisticsService.updateCourierLocation(body);
  }

  @Post('deliveries/finalize')
  finalizeDelivery(@Body() body: any): Observable<any> {
    return this.logisticsService.finalizeDelivery(body);
  }

  @Post('deliveries/attempt')
  recordDeliveryAttempt(@Body() body: any): Observable<any> {
    return this.logisticsService.recordDeliveryAttempt(body);
  }

  @Post('geocode')
  geocodeAddress(@Body() body: any): Observable<any> {
    return this.logisticsService.geocodeAddress(body);
  }

  @Post('geocode/reverse')
  reverseGeocode(@Body() body: any): Observable<any> {
    return this.logisticsService.reverseGeocode(body);
  }
}
