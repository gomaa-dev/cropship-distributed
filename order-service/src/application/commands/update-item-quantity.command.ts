export interface UpdateItemQuantityCommand {
  readonly cartId: string;
  readonly cartItemId: string;
  readonly quantity: number;
}
