export type DriverStatus = 'IDLE' | 'ON_DELIVERY' | 'OFFLINE';

export interface AssignDriverRequestDto {
  orderId: string;
  destinationLat: number;
  destinationLng: number;
  deliveryAddressSnapshot: any;
}

export interface UpdateDriverStatusRequestDto {
  driverId: string;
  newStatus: DriverStatus;
}
