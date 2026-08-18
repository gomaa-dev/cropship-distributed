import { Injectable } from '@nestjs/common';
import { INotificationDispatchReadRepository, DispatchSummaryDto } from '../../domain/contracts/notification-dispatch.read.repository.interface';

@Injectable()
export class GetDispatchesByCorrelationUseCase {
  constructor(private readonly dispatchReadRepo: INotificationDispatchReadRepository) {}

  async execute(correlationId: string): Promise<DispatchSummaryDto[]> {
    return this.dispatchReadRepo.findByCorrelationId(correlationId);
  }
}


