import {
  CartItemDto,
  CartResponseDto,
  CartSummaryDto,
  CheckoutSummaryDto,
} from '@shared/contracts/cart/api/cart-dtos';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { CartItem } from '../../domain/aggregates/entities/cart-item.entity';

export class CartDtoMapper {
  static toResponseDto(cart: Cart): CartResponseDto {
    return {
      id: cart.id.toString(),
      customerId: cart.customerId.toString(),
      status: cart.status,
      items: cart.items.map((item) => this.toItemDto(item)),
      totalQuantity: cart.totalQuantity,
      totalPriceCents: Number(cart.totalPriceCents),
      currency: cart.currency,
      createdAt: cart.createdAt.toISOString(),
      updatedAt: cart.updatedAt.toISOString(),
    };
  }

  static toItemDto(item: CartItem): CartItemDto {
    const originalPrice = item.getOriginalUnitPriceCents();

    return {
      id: item.getId().toString(),
      productId: item.getProductId().toString(),
      productNameEn: item.getProductNameEn(),
      productNameAr: item.getProductNameAr(),
      unit: item.getUnit(),
      priceUnit: item.getPriceUnit(),
      quantity: item.getQuantityValue(),
      quantityConstraints: item.getQuantityConstraints(),
      unitPriceCents: Number(item.getUnitPriceCents()),
      originalUnitPriceCents: originalPrice !== null ? Number(originalPrice) : null,
      subtotalCents: Number(item.getSubtotal().cents),
      image: item.getImageUrl(),
    };
  }

  static toSummaryDto(cart: Cart): CartSummaryDto {
    return {
      id: cart.id.toString(),
      status: cart.status,
      itemCount: cart.items.length,
      totalQuantity: cart.totalQuantity,
      totalPriceCents: Number(cart.totalPriceCents),
      currency: cart.currency,
      updatedAt: cart.updatedAt.toISOString(),
    };
  }

  static toCheckoutSummaryDto(cart: Cart): CheckoutSummaryDto {
    const { eligible, reasons } = cart.canCheckout();
    return {
      id: cart.id.toString(),
      customerId: cart.customerId.toString(),
      items: cart.items.map((item) => this.toItemDto(item)),
      subtotalCents: Number(cart.totalPriceCents),
      totalQuantity: cart.totalQuantity,
      currency: cart.currency,
      canCheckout: eligible,
      reasons,
    };
  }
}
