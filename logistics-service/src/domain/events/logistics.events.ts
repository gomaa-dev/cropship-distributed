// @ts-nocheck
export class DomainEvent {
    public occurredOn: Date = new Date();
}

export class DeliveryScheduledEvent extends DomainEvent {
    constructor(public readonly deliveryId: string, public readonly orderId: string, public readonly estimatedDelivery: Date) { super(); }
}

export class DriverAssignedEvent extends DomainEvent {
    constructor(public readonly deliveryId: string, public readonly driverId: string) { super(); }
}

export class DeliveryStartedEvent extends DomainEvent {
    constructor(public readonly deliveryId: string, public readonly driverId: string, public readonly startTime: Date) { super(); }
}

export class DeliveryAttemptFailedEvent extends DomainEvent {
    constructor(public readonly deliveryId: string, public readonly reason: string, public readonly notes?: string) { super(); }
}

export class DeliveryDeliveredEvent extends DomainEvent {
    constructor(public readonly deliveryId: string, public readonly driverId: string, public readonly deliveredAt: Date) { super(); }
}

export class DriverLocationUpdatedEvent extends DomainEvent {
    constructor(public readonly driverId: string, public readonly lat: number, public readonly lng: number) { super(); }
}
