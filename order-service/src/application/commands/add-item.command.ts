export interface AddItemCommand {
  readonly cartId: string;
  readonly productId: string;
  readonly quantity: number;
}
