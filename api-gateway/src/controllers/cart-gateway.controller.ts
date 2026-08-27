import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface CartServiceClient {
  createCart(data: any): Observable<any>;
  getActiveCart(data: any): Observable<any>;
  findCartById(data: any): Observable<any>;
  cartAddItem(data: any): Observable<any>;
  cartUpdateItemQuantity(data: any): Observable<any>;
  cartRemoveItem(data: any): Observable<any>;
  clearCart(data: any): Observable<any>;
  cartReactivate(data: any): Observable<any>;
  cartSoftDelete(data: any): Observable<any>;
  cartRestore(data: any): Observable<any>;
}

@ApiTags('Cart')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('carts')
export class CartGatewayController implements OnModuleInit {
  private orderService: CartServiceClient;

  constructor(@Inject('ORDER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.orderService = this.client.getService<CartServiceClient>('OrderService');
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new cart' })
  async createCart(
    @User('userId') userId: string,
    @Body() body: { customerId?: string },
  ) {
    return lastValueFrom(
      this.orderService.createCart({
        userId,
        customerId: body.customerId ?? userId,
      }),
    );
  }

  @Get('active')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get active cart for current user' })
  async getActiveCart(@User('userId') userId: string) {
    return lastValueFrom(
      this.orderService.getActiveCart({ userId }),
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get cart by ID' })
  async findById(@Param('id') id: string) {
    return lastValueFrom(
      this.orderService.findCartById({ id }),
    );
  }

  @Post(':id/items')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Add item to cart' })
  async addItem(
    @Param('id') cartId: string,
    @Body() body: { productId: string; quantity: number },
  ) {
    return lastValueFrom(
      this.orderService.cartAddItem({
        cartId,
        productId: body.productId,
        quantity: body.quantity,
      }),
    );
  }

  @Put(':id/items/:cartItemId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update item quantity' })
  async updateItemQuantity(
    @Param('id') cartId: string,
    @Param('cartItemId') cartItemId: string,
    @Body() body: { quantity: number },
  ) {
    return lastValueFrom(
      this.orderService.cartUpdateItemQuantity({
        cartId,
        cartItemId,
        quantity: body.quantity,
      }),
    );
  }

  @Delete(':id/items/:cartItemId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove item from cart' })
  async removeItem(
    @Param('id') cartId: string,
    @Param('cartItemId') cartItemId: string,
  ) {
    return lastValueFrom(
      this.orderService.cartRemoveItem({ cartId, cartItemId }),
    );
  }

  @Delete(':id/clear')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Clear entire cart' })
  async clearCart(@Param('id') cartId: string) {
    return lastValueFrom(
      this.orderService.clearCart({ cartId }),
    );
  }

  @Post(':id/reactivate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reactivate abandoned cart' })
  async reactivate(@Param('id') cartId: string) {
    return lastValueFrom(
      this.orderService.cartReactivate({ cartId }),
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Soft delete cart' })
  async softDelete(
    @Param('id') cartId: string,
    @User('userId') userId: string,
    @Body() body: { reason?: string },
  ) {
    return lastValueFrom(
      this.orderService.cartSoftDelete({
        cartId,
        deletedBy: userId,
        reason: body.reason,
      }),
    );
  }

  @Post(':id/restore')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Restore soft-deleted cart' })
  async restore(@Param('id') cartId: string) {
    return lastValueFrom(
      this.orderService.cartRestore({ cartId }),
    );
  }
}
