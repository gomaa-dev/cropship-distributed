export interface CartItemDto {
  id: string;
  productId: string;
  productNameEn: string;
  productNameAr: string;
  unit: string;
  priceUnit: number;
  quantity: number;
  quantityConstraints: {
    min: number;
    max: number;
    step: number;
  };
  unitPriceCents: number;
  originalUnitPriceCents: number | null;
  subtotalCents: number;
  image: string | null;
}

export interface CartResponseDto {
  id: string;
  customerId: string;
  status: string;
  items: CartItemDto[];
  totalQuantity: number;
  totalPriceCents: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartSummaryDto {
  id: string;
  status: string;
  itemCount: number;
  totalQuantity: number;
  totalPriceCents: number;
  currency: string;
  updatedAt: string;
}

export interface CheckoutSummaryDto {
  id: string;
  customerId: string;
  items: CartItemDto[];
  subtotalCents: number;
  totalQuantity: number;
  currency: string;
  canCheckout: boolean;
  reasons: string[];
}
