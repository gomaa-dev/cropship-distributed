export interface SoftDeleteCartCommand {
  readonly cartId: string;
  readonly deletedBy: string;
  readonly reason?: string;
}
