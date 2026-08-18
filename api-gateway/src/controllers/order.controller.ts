import { Controller, Post, Get, Put, Delete, Body, Param, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('orders')
export class OrderController implements OnModuleInit {
  private orderService: any;

  constructor(@Inject('ORDER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.orderService = this.client.getService<any>('OrderService');
  }

  @Post()
  createOrder(@Body() body: any): Observable<any> {
    return this.orderService.createOrder(body);
  }

  @Get(':id')
  findOrderById(@Param('id') id: string): Observable<any> {
    return this.orderService.findOrderById({ id });
  }

  @Post(':id/confirm')
  confirmOrder(@Param('id') id: string): Observable<any> {
    return this.orderService.confirmOrder({ id });
  }

  @Post(':id/process')
  processOrder(@Param('id') id: string): Observable<any> {
    return this.orderService.processOrder({ id });
  }

  @Post('ship')
  shipOrder(@Body() body: any): Observable<any> {
    return this.orderService.shipOrder(body);
  }

  @Post(':id/deliver')
  deliverOrder(@Param('id') id: string): Observable<any> {
    return this.orderService.deliverOrder({ id });
  }

  @Post('cancel')
  cancelOrder(@Body() body: any): Observable<any> {
    return this.orderService.cancelOrder(body);
  }

  @Post('payment/received')
  markPaymentReceived(@Body() body: any): Observable<any> {
    return this.orderService.markPaymentReceived(body);
  }

  @Post(':id/payment-link')
  generatePaymentLink(@Param('id') id: string): Observable<any> {
    return this.orderService.generatePaymentLink({ id });
  }

  @Post('note')
  addOrderNote(@Body() body: any): Observable<any> {
    return this.orderService.addOrderNote(body);
  }

  @Post('refunds')
  submitRefundRequest(@Body() body: any): Observable<any> {
    return this.orderService.submitRefundRequest(body);
  }

  @Post('refunds/:id/approve')
  approveRefundRequest(@Param('id') id: string): Observable<any> {
    return this.orderService.approveRefundRequest({ id });
  }

  @Post('refunds/reject')
  rejectRefundRequest(@Body() body: any): Observable<any> {
    return this.orderService.rejectRefundRequest(body);
  }

  @Post('reorder')
  reorderItems(@Body() body: any): Observable<any> {
    return this.orderService.reorderItems(body);
  }

  // Cart operations
  @Post('carts')
  createCart(@Body() body: any): Observable<any> {
    return this.orderService.createCart(body);
  }

  @Post('carts/items')
  addCartItem(@Body() body: any): Observable<any> {
    return this.orderService.addCartItem(body);
  }

  @Put('carts/items')
  updateCartItemQuantity(@Body() body: any): Observable<any> {
    return this.orderService.updateCartItemQuantity(body);
  }

  @Delete('carts/items')
  removeCartItem(@Body() body: any): Observable<any> {
    return this.orderService.removeCartItem(body);
  }

  @Delete('carts/:id/clear')
  clearCart(@Param('id') id: string): Observable<any> {
    return this.orderService.clearCart({ id });
  }

  @Post('carts/get')
  getCart(@Body() body: any): Observable<any> {
    return this.orderService.getCart(body);
  }

  @Post('carts/:id/abandon')
  abandonCart(@Param('id') id: string): Observable<any> {
    return this.orderService.abandonCart({ id });
  }
}
