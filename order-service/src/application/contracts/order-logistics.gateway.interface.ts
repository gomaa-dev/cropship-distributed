export interface AssignDriverData {
  orderId: string;
  destinationLat: number;
  destinationLng: number;
  deliveryAddressSnapshot: any;
}

export abstract class IOrderLogisticsGateway {
  abstract assignDriver(data: AssignDriverData): Promise<void>;
  abstract findUserIdByDriverId(driverId: string): Promise<string | null>;
}

