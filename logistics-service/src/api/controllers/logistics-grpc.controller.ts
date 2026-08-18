// @ts-nocheck
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AssignDriverUseCase, StartDeliveryUseCase, FailDeliveryAttemptUseCase, CompleteDeliveryUseCase, GetActiveDeliveriesUseCase } from '../../application/use-cases/logistics.use-cases';
import { DeliveryQueryService } from '../../application/queries/delivery-query.service';

@Controller()
export class LogisticsGrpcController {
    constructor(
        private assignDriver: AssignDriverUseCase,
        private startDelivery: StartDeliveryUseCase,
        private failDelivery: FailDeliveryAttemptUseCase,
        private completeDelivery: CompleteDeliveryUseCase,
        private activeDeliveries: GetActiveDeliveriesUseCase,
        private queryService: DeliveryQueryService
    ) {}

    @GrpcMethod('LogisticsService', 'AssignDriver')
    async assignDriverMethod(data: { deliveryId: string }) {
        await this.assignDriver.execute(data.deliveryId);
        return { success: true };
    }

    @GrpcMethod('LogisticsService', 'StartDelivery')
    async startDeliveryMethod(data: { deliveryId: string }) {
        await this.startDelivery.execute(data.deliveryId);
        return { success: true };
    }

    @GrpcMethod('LogisticsService', 'FailDeliveryAttempt')
    async failDeliveryAttemptMethod(data: { deliveryId: string, reason: string, notes?: string }) {
        await this.failDelivery.execute(data.deliveryId, data.reason, data.notes);
        return { success: true };
    }

    @GrpcMethod('LogisticsService', 'CompleteDelivery')
    async completeDeliveryMethod(data: { deliveryId: string }) {
        await this.completeDelivery.execute(data.deliveryId);
        return { success: true };
    }

    @GrpcMethod('LogisticsService', 'GetDeliveryStatus')
    async getDeliveryStatusMethod(data: { deliveryId: string }) {
        const res = await this.queryService.getDeliveryStatus(data.deliveryId);
        return { status: res?.status || 'UNKNOWN' };
    }

    @GrpcMethod('LogisticsService', 'GetActiveDeliveries')
    async getActiveDeliveriesMethod(data: { driverId: string }) {
        const deliveries = await this.activeDeliveries.execute(data.driverId);
        return { deliveries };
    }
}
