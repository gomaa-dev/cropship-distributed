import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { GetDispatchesByCorrelationUseCase } from '../../application/use-cases/get-dispatches-by-correlation.use-case';
import { GetDispatchUseCase } from '../../application/use-cases/get-dispatch.use-case';
import { NotificationDispatchQueryDto } from '@shared/dtos/notification/dispatch-list.query.dto';

export interface DispatchIdPayload {
  id: string;
}

@Controller()
export class NotificationDispatchGrpcController {
  constructor(
    private readonly getByCorrelationUseCase: GetDispatchesByCorrelationUseCase,
    private readonly getByIdUseCase: GetDispatchUseCase,
  ) {}

  @GrpcMethod('NotificationService', 'NotificationDispatchGetByCorrelation')
  async getByCorrelation(data: NotificationDispatchQueryDto) {
    return this.getByCorrelationUseCase.execute(data.correlationId);
  }

  @GrpcMethod('NotificationService', 'NotificationDispatchGetById')
  async getById(data: DispatchIdPayload) {
    return await this.getByIdUseCase.execute(data.id);
  }
}
