import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UpdateLocationRequestDto } from '@shared/dtos/logistics/requests/update-location.request.dto';
import { UpdateCourierLocationUseCase } from '../../application/use-cases/update-courier-location.use-case';

export interface LocationDriverPayload {
  id: string;
}

@Controller()
export class LocationGrpcController {
  constructor(private readonly updateLocationUseCase: UpdateCourierLocationUseCase) {}

  @GrpcMethod('LogisticsService', 'UpdateLocation')
  async updateLocation(data: UpdateLocationRequestDto & LocationDriverPayload): Promise<void> {
    await this.updateLocationUseCase.execute({
      driverId: data.id,
      latitude: data.latitude,
      longitude: data.longitude,
    });
  }
}
