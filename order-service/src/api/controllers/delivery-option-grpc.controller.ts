import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { DeliveryOptionQueryService } from '../../application/queries/delivery-option.query-service';
import { UpdateDeliveryOptionRequestDto } from '@shared/dtos/order/requests/update-delivery-option.request.dto';
import { DeliveryOptionResponseDto } from '@shared/dtos/order/responses/delivery-option.response.dto';

export interface EmptyPayload {}

@Controller()
export class DeliveryOptionGrpcController {
  constructor(
    private readonly queryService: DeliveryOptionQueryService,
  ) {}

  @GrpcMethod('OrderService', 'DeliveryOptionGetActiveOptions')
  async getActiveOptions(_data: EmptyPayload): Promise<DeliveryOptionResponseDto[]> {
    return this.queryService.getActiveDeliveryOptions();
  }

  @GrpcMethod('OrderService', 'DeliveryOptionGetAllOptions')
  async getAllOptions(_data: EmptyPayload): Promise<DeliveryOptionResponseDto[]> {
    return this.queryService.getAllDeliveryOptions();
  }

  @GrpcMethod('OrderService', 'DeliveryOptionUpdateOption')
  async updateOption(data: UpdateDeliveryOptionRequestDto & { id: string }): Promise<DeliveryOptionResponseDto> {
    return this.queryService.updateDeliveryOption(data.id, {
      isActive: data.isActive,
      customFee: data.customFee,
    } as any);
  }
}
