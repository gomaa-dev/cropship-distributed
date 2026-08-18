export class DeleteProductCommand {
  constructor(
    public readonly id: string,
    public readonly deletedBy: string,
  ) {}
}
