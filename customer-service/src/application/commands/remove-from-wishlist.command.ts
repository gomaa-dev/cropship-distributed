export class RemoveFromWishlistCommand {
  constructor(
    public readonly userId: string,
    public readonly productId: string,
  ) {}
}

