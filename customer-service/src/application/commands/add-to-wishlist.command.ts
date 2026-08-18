export class AddToWishlistCommand {
  constructor(
    public readonly userId: string,
    public readonly productId: string,
  ) {}
}

