import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { DeliveryId } from '@logistics/domain/value-objects/delivery-id.vo';

import { DeliveryStatus } from '../enums/prisma-enums';

import { DeliveryCompletedEvent, DeliveryInTransitEvent, ProximityAlertEvent } from '../events';
import {
  InvalidStateTransitionException,
  MaxAttemptsExceededException,
} from '../exceptions/logistics.exceptions';
import { DeliveryAttempt } from '../value-objects/delivery-attempt.vo';

export interface DeliveryProps {
  id: DeliveryId;
  orderId: string;
  driverId: string | null;
  status: DeliveryStatus;
  deliveryAddressSnapshot: any;
  deliveryLat: number | null;
  deliveryLng: number | null;
  estimatedDelivery: Date | null;
  actualDelivery: Date | null;
  pickedUpAt: Date | null;
  inTransitAt: Date | null;
  attemptCount: number;
  maxAttempts: number;
  attempts: DeliveryAttempt[];
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class Delivery extends BaseAggregateRoot<DeliveryProps> {
  private constructor(private readonly _props: DeliveryProps) {
    super();
    this.validateInvariants();
  }

  static create(
    orderId: string,
    deliveryAddressSnapshot: any,
    maxAttempts: number,
    driverId?: string,
    deliveryLat?: number,
    deliveryLng?: number,
    estimatedDelivery?: Date,
  ): Delivery {
    return new Delivery({
      orderId,
      driverId: driverId ?? null,
      deliveryAddressSnapshot,
      deliveryLat: deliveryLat ?? null,
      deliveryLng: deliveryLng ?? null,
      estimatedDelivery: estimatedDelivery ?? null,
      id: DeliveryId.create(),
      status: DeliveryStatus.PROCESSING,
      attemptCount: 0,
      attempts: [],
      pickedUpAt: null,
      inTransitAt: null,
      actualDelivery: null,
      maxAttempts,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
    });
  }

  static rehydrate(props: DeliveryProps): Delivery {
    const delivery = new Delivery(props);
    delivery.hydrateVersion(props.version);
    return delivery;
  }

  private validateInvariants(): void {
    if (this._props.attemptCount > this._props.maxAttempts) {
      throw new MaxAttemptsExceededException({
        deliveryId: this._props.id.toString(),
        maxAttempts: this._props.maxAttempts,
      });
    }
  }

  markPickedUp(): void {
    if (this._props.status !== DeliveryStatus.PROCESSING) {
      throw new InvalidStateTransitionException({
        message: 'Delivery must be in PROCESSING state to be picked up',
      });
    }
    this._props.status = DeliveryStatus.PICKED_UP;
    this._props.pickedUpAt = new Date();
    this.touch();
  }

  markInTransit(): void {
    if (this._props.status !== DeliveryStatus.PICKED_UP) {
      throw new InvalidStateTransitionException({
        message: 'Delivery must be PICKED_UP before going IN_TRANSIT',
      });
    }
    this._props.status = DeliveryStatus.IN_TRANSIT;
    this._props.inTransitAt = new Date();
    this.touch();

    const aggregateId = this.id.toString();
    this.addEvent(
      new DeliveryInTransitEvent(aggregateId, {
        orderId: this._props.orderId,
        driverId: this._props.driverId!,
      }),
    );
  }

  recordAttempt(
    outcome: 'SUCCESS' | 'FAILED',
    failureReason?: string | null,
    notes?: string | null,
  ): void {
    this._props.attemptCount += 1;
    this.validateInvariants();
    const attempt = DeliveryAttempt.create({
      attemptNumber: this._props.attemptCount,
      timestamp: new Date(),
      outcome,
      failureReason,
      notes,
    });
    this._props.attempts.push(attempt);
    this.touch();

    if (outcome === 'SUCCESS') {
      this.markDelivered();
    } else if (this._props.attemptCount >= this._props.maxAttempts) {
      this.markFailed();
    }
  }

  private markDelivered(): void {
    this._props.status = DeliveryStatus.DELIVERED;
    this._props.actualDelivery = new Date();
    this.touch();

    const aggregateId = this.id.toString();
    this.addEvent(
      new DeliveryCompletedEvent(aggregateId, {
        orderId: this._props.orderId,
        driverId: this._props.driverId!,
      }),
    );
  }

  private markFailed(): void {
    this._props.status = DeliveryStatus.FAILED;
    this.touch();
  }

  cancel(): void {
    if (this._props.status === DeliveryStatus.DELIVERED) {
      throw new InvalidStateTransitionException({ message: 'Cannot cancel a delivered delivery' });
    }
    this._props.status = DeliveryStatus.CANCELLED;
    this.validateInvariants();
    this.touch();
  }

  evaluateProximity(driverLat: number, driverLng: number, radiusMeters: number): void {
    if (this._props.status !== DeliveryStatus.IN_TRANSIT) return;
    if (this._props.deliveryLat === null || this._props.deliveryLng === null) return;

    const R = 6371e3;
    const φ1 = (driverLat * Math.PI) / 180;
    const φ2 = (this._props.deliveryLat * Math.PI) / 180;
    const Δφ = ((this._props.deliveryLat - driverLat) * Math.PI) / 180;
    const Δλ = ((this._props.deliveryLng - driverLng) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    if (distance <= radiusMeters) {
      const aggregateId = this.id.toString();
      this.addEvent(
        new ProximityAlertEvent(aggregateId, {
          orderId: this._props.orderId,
          driverId: this._props.driverId!,
          distanceMeters: Math.round(distance),
          estimatedArrivalSeconds: 0, // Placeholder
        }),
      );
    }
  }

  // --- Getters ---

  get id(): DeliveryId {
    return this._props.id;
  }
  get orderId(): string {
    return this._props.orderId;
  }
  get driverId(): string | null {
    return this._props.driverId;
  }
  get status(): DeliveryStatus {
    return this._props.status;
  }
  get deliveryAddressSnapshot(): any {
    return this._props.deliveryAddressSnapshot;
  }
  get deliveryLat(): number | null {
    return this._props.deliveryLat;
  }
  get deliveryLng(): number | null {
    return this._props.deliveryLng;
  }
  get estimatedDelivery(): Date | null {
    return this._props.estimatedDelivery;
  }
  get actualDelivery(): Date | null {
    return this._props.actualDelivery;
  }
  get pickedUpAt(): Date | null {
    return this._props.pickedUpAt;
  }
  get inTransitAt(): Date | null {
    return this._props.inTransitAt;
  }
  get attemptCount(): number {
    return this._props.attemptCount;
  }
  get maxAttempts(): number {
    return this._props.maxAttempts;
  }
  get attempts(): ReadonlyArray<DeliveryAttempt> {
    return this._props.attempts;
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  toObject(): DeliveryProps {
    return { ...this._props, attempts: [...this._props.attempts] };
  }

  getOriginalState(): DeliveryProps {
    return { ...this._props, attempts: [...this._props.attempts] };
  }
}

