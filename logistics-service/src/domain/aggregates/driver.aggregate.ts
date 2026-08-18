import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';
import { GeoCoordinate } from '@logistics/domain/value-objects/geo-coordinate.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { DriverStatus } from '../enums/prisma-enums';

import { DriverAssignedEvent, DriverStatusChangedEvent } from '../events';
import {
  DriverNotAvailableException,
  InvalidDriverCapacityException,
  InvalidStateTransitionException,
} from '../exceptions/logistics.exceptions';
import { Vehicle } from '../value-objects/vehicle.vo';

export interface DriverProps {
  id: DriverId;
  userId: UserId;
  vehicle: Vehicle | null;
  currentLocation: GeoCoordinate | null;
  locationUpdatedAt: Date | null;
  status: DriverStatus;
  rating: number | null;
  totalDeliveries: number;
  activeOrders: number;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class Driver extends BaseAggregateRoot<DriverProps> {
  private constructor(readonly _props: DriverProps) {
    super();
    this.validateInvariants();
  }

  // ==================== FACTORY ====================

  static create(userId: UserId, vehicle?: Vehicle): Driver {
    const props: DriverProps = {
      id: DriverId.create(),
      currentLocation: null,
      userId,
      vehicle: vehicle ?? null,
      locationUpdatedAt: null,
      status: DriverStatus.AVAILABLE,
      rating: null,
      totalDeliveries: 0,
      activeOrders: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
    };

    const driver = new Driver(props);
    return driver;
  }

  static rehydrate(props: DriverProps): Driver {
    const driver = new Driver(props);
    driver.hydrateVersion(props.version);
    return driver;
  }

  private validateInvariants(): void {
    if (this._props.activeOrders < 0) {
      throw new InvalidDriverCapacityException({ message: 'Active orders cannot be negative' });
    }
  }

  // --- State Machine Transitions ---

  goAvailable(): void {
    this.transitionTo(DriverStatus.AVAILABLE);
  }

  goOnBreak(): void {
    if (this._props.status === DriverStatus.BUSY) {
      throw new DriverNotAvailableException({
        message: 'Cannot go on break while busy with a delivery',
      });
    }
    this.transitionTo(DriverStatus.ON_BREAK);
  }

  goOffline(): void {
    if (this._props.status === DriverStatus.BUSY) {
      throw new DriverNotAvailableException({
        message: 'Cannot go offline while busy with a delivery',
      });
    }
    this.transitionTo(DriverStatus.OFFLINE);
  }

  assignToDelivery(deliveryId: string, orderId: string): void {
    if (this._props.status !== DriverStatus.AVAILABLE) {
      throw new InvalidStateTransitionException({
        message: `Driver is not available for assignment. Current status: ${this._props.status}`,
      });
    }

    this.transitionTo(DriverStatus.BUSY);
    this._props.activeOrders += 1;
    this.touch();

    const aggregateId = this.id.toString();
    this.addEvent(
      new DriverAssignedEvent(aggregateId, {
        deliveryId,
        orderId,
      }),
    );
  }

  completeDelivery(): void {
    if (this._props.status !== DriverStatus.BUSY) {
      throw new InvalidStateTransitionException({
        message: 'Driver is not currently on a delivery',
      });
    }

    this._props.totalDeliveries += 1;
    this._props.activeOrders = Math.max(0, this._props.activeOrders - 1);
    this.transitionTo(DriverStatus.AVAILABLE);
    this.touch();
  }

  cancelAssignment(): void {
    if (this._props.status !== DriverStatus.BUSY) {
      throw new InvalidStateTransitionException({
        message: 'Driver is not currently on an assignment',
      });
    }

    this._props.activeOrders = Math.max(0, this._props.activeOrders - 1);
    this.transitionTo(DriverStatus.AVAILABLE);
    this.touch();
  }

  updateLocation(lat: number, lng: number): void {
    this._props.currentLocation = GeoCoordinate.create(lat, lng);
    this._props.locationUpdatedAt = new Date();
    this.touch();
  }

  private transitionTo(newStatus: DriverStatus): void {
    if (this._props.status === newStatus) return;

    const oldStatus = this._props.status;
    this._props.status = newStatus;
    this.validateInvariants();
    this.touch();

    const aggregateId = this.id.toString();
    this.addEvent(
      new DriverStatusChangedEvent(aggregateId, {
        oldStatus,
        newStatus,
      }),
    );
  }

  // --- Getters ---

  get id(): DriverId {
    return this._props.id;
  }
  get userId(): UserId {
    return this._props.userId;
  }
  get vehicle(): Vehicle | null {
    return this._props.vehicle;
  }

  get currentLocation(): GeoCoordinate | null {
    return this._props.currentLocation;
  }

  get locationUpdatedAt(): Date | null {
    return this._props.locationUpdatedAt;
  }

  get hasRefrigeratedVehicle(): boolean {
    return this._props.vehicle?.isRefrigerated() ?? false;
  }

  get status(): DriverStatus {
    return this._props.status;
  }
  get rating(): number | null {
    return this._props.rating;
  }
  get totalDeliveries(): number {
    return this._props.totalDeliveries;
  }
  get activeOrders(): number {
    return this._props.activeOrders;
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get updatedAt(): Date {
    return this._props.updatedAt;
  }
  canCarryLoad(weightKg: number, volumeLiters: number): boolean {
    return this._props.vehicle?.canCarry(weightKg, volumeLiters) ?? false;
  }
  private touch(): void {
    this._props.updatedAt = new Date();
  }

  getOriginalState(): DriverProps {
    return { ...this._props };
  }
}

