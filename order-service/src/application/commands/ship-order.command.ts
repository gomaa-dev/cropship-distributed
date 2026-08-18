export interface ShipOrderCommand {
  readonly orderId: string;
  readonly driverId: string;
  readonly driverPhone: string;
  readonly estimatedDelivery: Date | null;
  readonly actorId: string | null;
}
