import { DriverDto } from '../../../shared/api/dtos/driver.dto';
import { Driver } from '../../domain/aggregates/driver.aggregate';

export class DriverDtoMapper {
  static toDto(driver: Driver): DriverDto {
    return {
      id: driver.id.toString(),
      userId: driver.userId.toString(),
      status: driver.status,
      vehicleType: driver.vehicle?.type ?? null,
      licensePlate: driver.vehicle?.licensePlate ?? null,
      rating: driver.rating,
      currentLat: driver.currentLocation?.latitude ?? null,
      currentLng: driver.currentLocation?.longitude ?? null,
      locationUpdatedAt: driver.locationUpdatedAt?.toISOString() ?? null,
    };
  }
}
