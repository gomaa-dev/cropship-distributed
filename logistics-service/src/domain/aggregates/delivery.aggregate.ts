// @ts-nocheck
export class BaseAggregateRoot {
    public id: string;
    constructor(id: string) { this.id = id; }
    public addDomainEvent(event: any) {}
    public clearDomainEvents() {}
}

import { DeliveryAttempt } from '../entities/delivery-attempt.entity';
import { DriverAssignedEvent, DeliveryStartedEvent, DeliveryAttemptFailedEvent, DeliveryDeliveredEvent } from '../events/logistics.events';
import { LogisticsException } from '../exceptions/logistics.exceptions';

export interface DeliveryProps {
    id: string;
    orderId: string;
    driverId?: string | null;
    status: string;
    deliveryAddressSnapshot: any;
    deliveryLat: number;
    deliveryLng: number;
    estimatedDelivery?: Date | null;
    actualDelivery?: Date | null;
    pickedUpAt?: Date | null;
    inTransitAt?: Date | null;
    attemptCount: number;
    maxAttempts: number;
    attempts: DeliveryAttempt[];
}

export class Delivery extends BaseAggregateRoot {
    orderId: string;
    driverId: string | null;
    status: string;
    deliveryAddressSnapshot: any;
    deliveryLat: number;
    deliveryLng: number;
    estimatedDelivery: Date | null;
    actualDelivery: Date | null;
    pickedUpAt: Date | null;
    inTransitAt: Date | null;
    attemptCount: number;
    maxAttempts: number;
    attempts: DeliveryAttempt[];

    constructor(props: DeliveryProps) {
        super(props.id);
        this.orderId = props.orderId;
        this.driverId = props.driverId || null;
        this.status = props.status;
        this.deliveryAddressSnapshot = props.deliveryAddressSnapshot;
        this.deliveryLat = props.deliveryLat;
        this.deliveryLng = props.deliveryLng;
        this.estimatedDelivery = props.estimatedDelivery || null;
        this.actualDelivery = props.actualDelivery || null;
        this.pickedUpAt = props.pickedUpAt || null;
        this.inTransitAt = props.inTransitAt || null;
        this.attemptCount = props.attemptCount;
        this.maxAttempts = props.maxAttempts;
        this.attempts = props.attempts || [];
    }

    assignDriver(driverId: string) {
        this.driverId = driverId;
        this.status = 'ASSIGNED';
        this.addDomainEvent(new DriverAssignedEvent(this.id, driverId));
    }

    startDelivery() {
        if (!this.driverId) throw new LogisticsException("Cannot start without a driver");
        this.status = 'IN_TRANSIT';
        this.inTransitAt = new Date();
        this.addDomainEvent(new DeliveryStartedEvent(this.id, this.driverId, this.inTransitAt));
    }

    failAttempt(reason: string, notes?: string) {
        this.attemptCount++;
        const attempt = new DeliveryAttempt({
            id: `${this.id}-attempt-${this.attemptCount}`,
            deliveryId: this.id,
            attemptNumber: this.attemptCount,
            timestamp: new Date(),
            outcome: 'FAILED',
            failureReason: reason,
            notes: notes
        });
        this.attempts.push(attempt);
        if (this.attemptCount >= this.maxAttempts) {
            this.status = 'FAILED';
        }
        this.addDomainEvent(new DeliveryAttemptFailedEvent(this.id, reason, notes));
    }

    completeDelivery() {
        if (!this.driverId) throw new LogisticsException("Cannot complete without a driver");
        this.status = 'DELIVERED';
        this.actualDelivery = new Date();
        this.addDomainEvent(new DeliveryDeliveredEvent(this.id, this.driverId, this.actualDelivery));
    }
}
