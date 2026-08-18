import { Injectable, Inject } from '@nestjs/common';
import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { IDeliveryRepository } from '../../domain/contracts/delivery.repository.interface';
import { VegetableDeliveryStrategyFactory } from '../../domain/strategies/driver-assignment.strategy';
import { DeliveryNotFoundException } from '../../domain/exceptions/logistics.exceptions';

@Injectable()
export class AssignDriverUseCase {
    constructor(
        @Inject('IDriverRepository') private readonly driverRepo: IDriverRepository,
        @Inject('IDeliveryRepository') private readonly deliveryRepo: IDeliveryRepository
    ) {}

    async execute(deliveryId: string): Promise<void> {
        const delivery = await this.deliveryRepo.findById(deliveryId);
        if (!delivery) throw new DeliveryNotFoundException(deliveryId);

        const availableDrivers = await this.driverRepo.findAvailable();
        const strategy = VegetableDeliveryStrategyFactory.getStrategy();
        const bestDriver = strategy.findBestDriver(availableDrivers, delivery);

        if (bestDriver) {
            delivery.assignDriver(bestDriver.id);
            bestDriver.assignDelivery();
            await this.deliveryRepo.save(delivery);
            await this.driverRepo.save(bestDriver);
        }
    }
}

@Injectable()
export class StartDeliveryUseCase {
    constructor(@Inject('IDeliveryRepository') private readonly deliveryRepo: IDeliveryRepository) {}
    async execute(deliveryId: string): Promise<void> {
        const delivery = await this.deliveryRepo.findById(deliveryId);
        if (!delivery) throw new DeliveryNotFoundException(deliveryId);
        delivery.startDelivery();
        await this.deliveryRepo.save(delivery);
    }
}

@Injectable()
export class FailDeliveryAttemptUseCase {
    constructor(@Inject('IDeliveryRepository') private readonly deliveryRepo: IDeliveryRepository) {}
    async execute(deliveryId: string, reason: string, notes?: string): Promise<void> {
        const delivery = await this.deliveryRepo.findById(deliveryId);
        if (!delivery) throw new DeliveryNotFoundException(deliveryId);
        delivery.failAttempt(reason, notes);
        await this.deliveryRepo.save(delivery);
    }
}

@Injectable()
export class CompleteDeliveryUseCase {
    constructor(
        @Inject('IDriverRepository') private readonly driverRepo: IDriverRepository,
        @Inject('IDeliveryRepository') private readonly deliveryRepo: IDeliveryRepository
    ) {}
    async execute(deliveryId: string): Promise<void> {
        const delivery = await this.deliveryRepo.findById(deliveryId);
        if (!delivery) throw new DeliveryNotFoundException(deliveryId);
        
        const driverId = delivery.driverId;
        delivery.completeDelivery();
        await this.deliveryRepo.save(delivery);
        
        if (driverId) {
            const driver = await this.driverRepo.findById(driverId);
            if (driver) {
                driver.completeDelivery();
                await this.driverRepo.save(driver);
            }
        }
    }
}

@Injectable()
export class GetActiveDeliveriesUseCase {
    constructor(@Inject('IDeliveryRepository') private readonly deliveryRepo: IDeliveryRepository) {}
    async execute(driverId: string): Promise<any> {
        return [];
    }
}
