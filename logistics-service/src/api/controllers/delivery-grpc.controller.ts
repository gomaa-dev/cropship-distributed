import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AssignDriverRequestDto } from '@shared/dtos/logistics/requests/assign-driver.request.dto';
import { CompleteDeliveryRequestDto } from '@shared/dtos/logistics/requests/complete-delivery.request.dto';
import { RecordAttemptRequestDto } from '@shared/dtos/logistics/requests/record-attempt.request.dto';
import { AssignDriverUseCase } from '../../application/use-cases/assign-driver.use-case';
import { FinalizeDeliveryUseCase } from '../../application/use-cases/finalize-delivery.use-case';
import { RecordDeliveryAttemptUseCase } from '../../application/use-cases/record-delivery-attempt.use-case';
import { LogisticsQueryService } from '../../application/services/logistics-query.service';
import { DeliveryDto } from '@shared/api/dtos/delivery.dto';

export interface DeliveryIdPayload {
  id: string;
}

export interface DeliveryOrderIdPayload {
  orderId: string;
}

@Controller()
export class DeliveryGrpcController {
  constructor(
    private readonly assignDriverUseCase: AssignDriverUseCase,
    private readonly finalizeDeliveryUseCase: FinalizeDeliveryUseCase,
    private readonly recordAttemptUseCase: RecordDeliveryAttemptUseCase,
    private readonly queryService: LogisticsQueryService,
  ) {}

  @GrpcMethod('LogisticsService', 'DeliveryGetById')
  async getById(data: DeliveryIdPayload): Promise<DeliveryDto> {
    return this.queryService.findDeliveryById(data.id);
  }

  @GrpcMethod('LogisticsService', 'DeliveryGetByOrderId')
  async getByOrderId(data: DeliveryOrderIdPayload): Promise<DeliveryDto> {
    return this.queryService.findDeliveryByOrderId(data.orderId);
  }

  @GrpcMethod('LogisticsService', 'DeliveryAssignDriver')
  async assignDriver(data: AssignDriverRequestDto): Promise<void> {
    await this.assignDriverUseCase.execute({
      orderId: data.orderId,
      destinationLat: data.destinationLat,
      destinationLng: data.destinationLng,
      deliveryAddressSnapshot: data.deliveryAddressSnapshot,
    });
  }

  @GrpcMethod('LogisticsService', 'CompleteDelivery')
  async completeDelivery(data: CompleteDeliveryRequestDto & DeliveryIdPayload): Promise<void> {
    await this.finalizeDeliveryUseCase.execute({ deliveryId: data.id });
  }

  @GrpcMethod('LogisticsService', 'DeliveryRecordAttempt')
  async recordAttempt(data: RecordAttemptRequestDto & DeliveryIdPayload): Promise<void> {
    await this.recordAttemptUseCase.execute({
      deliveryId: data.id,
      outcome: data.outcome as any,
      failureReason: data.failureReason as any,
      notes: data.notes,
    });
  }
}
