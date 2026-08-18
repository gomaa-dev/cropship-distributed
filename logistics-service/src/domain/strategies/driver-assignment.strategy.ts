// @ts-nocheck
import { Driver } from '../aggregates/driver.aggregate';
import { Delivery } from '../aggregates/delivery.aggregate';

export interface IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null;
}

export class ProximityStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class RouteOptimizationStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class FreshnessStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class TemperatureControlStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class LoadBalancingStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class PerformanceWeightedStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class PriorityStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class TimeWindowStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class VehicleCapacityStrategy implements IDriverAssignmentStrategy {
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null { return drivers[0] || null; }
}

export class ChainedStrategy implements IDriverAssignmentStrategy {
    constructor(private strategies: IDriverAssignmentStrategy[]) {}
    findBestDriver(drivers: Driver[], delivery: Delivery): Driver | null {
        for (const strategy of this.strategies) {
            const driver = strategy.findBestDriver(drivers, delivery);
            if (driver) return driver;
        }
        return null;
    }
}

export class VegetableDeliveryStrategyFactory {
    static getStrategy(): IDriverAssignmentStrategy {
        return new ChainedStrategy([
            new PriorityStrategy(),
            new ProximityStrategy(),
            new LoadBalancingStrategy()
        ]);
    }
}
