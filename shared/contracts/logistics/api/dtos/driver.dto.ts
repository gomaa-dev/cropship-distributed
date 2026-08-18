export class DriverDto {
  id: string;
  userId: string;
  status: string;
  vehicleType?: string | null;
  licensePlate?: string | null;
  rating?: number | null;
  currentLat?: number | null;
  currentLng?: number | null;
  locationUpdatedAt?: string | null;
  name?: string;
  email?: string;
  phoneNumber?: string | null;
  isActive?: boolean;
}
