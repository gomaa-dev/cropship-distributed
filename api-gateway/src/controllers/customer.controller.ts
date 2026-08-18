import { Controller, Post, Get, Put, Delete, Body, Param, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('customers')
export class CustomerController implements OnModuleInit {
  private customerService: any;

  constructor(@Inject('CUSTOMER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.customerService = this.client.getService<any>('CustomerService');
  }

  @Post()
  createCustomer(@Body() body: any): Observable<any> {
    return this.customerService.createCustomer(body);
  }

  @Get(':id')
  findCustomerById(@Param('id') id: string): Observable<any> {
    return this.customerService.findCustomerById({ id });
  }

  @Post('addresses')
  addAddress(@Body() body: any): Observable<any> {
    return this.customerService.addAddress(body);
  }

  @Put('addresses')
  updateAddress(@Body() body: any): Observable<any> {
    return this.customerService.updateAddress(body);
  }

  @Delete('addresses')
  removeAddress(@Body() body: any): Observable<any> {
    return this.customerService.removeAddress(body);
  }

  @Post('addresses/default')
  setDefaultAddress(@Body() body: any): Observable<any> {
    return this.customerService.setDefaultAddress(body);
  }

  @Get(':id/addresses')
  getAddresses(@Param('id') id: string): Observable<any> {
    return this.customerService.getAddresses({ id });
  }

  @Put('gateway-id')
  updateGatewayCustomerId(@Body() body: any): Observable<any> {
    return this.customerService.updateGatewayCustomerId(body);
  }

  // Wishlist
  @Post('wishlist')
  addToWishlist(@Body() body: any): Observable<any> {
    return this.customerService.addToWishlist(body);
  }

  @Delete('wishlist')
  removeFromWishlist(@Body() body: any): Observable<any> {
    return this.customerService.removeFromWishlist(body);
  }

  @Get(':id/wishlist')
  getWishlist(@Param('id') id: string): Observable<any> {
    return this.customerService.getWishlist({ id });
  }

  // Subscriptions
  @Post('subscriptions/activate')
  activateSubscription(@Body() body: any): Observable<any> {
    return this.customerService.activateSubscription(body);
  }

  @Delete(':id/subscriptions')
  cancelSubscription(@Param('id') id: string): Observable<any> {
    return this.customerService.cancelSubscription({ id });
  }
}
