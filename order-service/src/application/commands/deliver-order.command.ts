export interface DeliverOrderCommand {
  readonly orderId: string;
  readonly actorId: string | null;
}
