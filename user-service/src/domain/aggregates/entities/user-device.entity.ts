import { UserId } from '@user/domain/value-objects/user-id.vo';
import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { DevicePlatform } from '@shared/domain/enums';
import { TokenProvider } from '../../enums/token-provider.enum';
import { UserDeviceId } from '../value-objects/user-device-id.vo';
import { UserDeviceRegistered } from '../../events/device/user-device-registered.event';
import { UserDeviceDeactivated } from '../../events/device/user-device-deactivated.event';

export interface UserDeviceProps {
  id: UserDeviceId;
  userId: UserId;
  deviceId: string | null;
  deviceToken: string;
  platform: DevicePlatform;
  tokenProvider: TokenProvider;
  deviceName: string | null;
  deviceModel: string | null;
  osVersion: string | null;
  appVersion: string | null;
  isActive: boolean;
  firstSeenAt: Date;
  lastActiveAt: Date;
  lastUsedAt: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class UserDevice extends BaseAggregateRoot<UserDeviceProps> {
  private constructor(private readonly _props: UserDeviceProps) {
    super();
  }

  static create(props: {
    userId: UserId;
    deviceId?: string;
    deviceToken: string;
    platform: DevicePlatform;
    tokenProvider?: TokenProvider;
    deviceName?: string;
    deviceModel?: string;
    osVersion?: string;
    appVersion?: string;
  }): UserDevice {
    const now = new Date();
    const id = UserDeviceId.create();
    const device = new UserDevice({
      id: id,
      userId: props.userId,
      deviceId: props.deviceId ?? null,
      deviceToken: props.deviceToken,
      platform: props.platform,
      tokenProvider: props.tokenProvider ?? TokenProvider.FCM,
      deviceName: props.deviceName ?? null,
      deviceModel: props.deviceModel ?? null,
      osVersion: props.osVersion ?? null,
      appVersion: props.appVersion ?? null,
      isActive: true,
      firstSeenAt: now,
      lastActiveAt: now,
      lastUsedAt: null,
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
      version: 1,
    });

    device.addEvent(
      new UserDeviceRegistered(
        id.value,
        {
          userId: props.userId.value,
          deviceToken: props.deviceToken,
          platform: props.platform,
          deviceId: props.deviceId,
        },
      ),
    );

    return device;
  }

  static rehydrate(props: UserDeviceProps): UserDevice {
    const device = new UserDevice(props);
    device.hydrateVersion(props.version);
    return device;
  }

  override getOriginalState(): UserDeviceProps {
    return {
      ...this._props,
    };
  }

  // Business logic
  updateActivity(): void {
    this._props.lastActiveAt = new Date();
    this._props.updatedAt = new Date();
  }

  updateToken(newToken: string): void {
    if (this._props.deviceToken === newToken) return;
    
    this._props.deviceToken = newToken;
    this._props.lastActiveAt = new Date();
    this._props.updatedAt = new Date();

    if (this._props.isActive) {
      this.addEvent(
        new UserDeviceRegistered(
          this.id.value,
          {
            userId: this.userId.value,
            deviceToken: this.deviceToken,
            platform: this.platform,
            deviceId: this.deviceId,
          },
        ),
      );
    }
  }

  updateDeviceInfo(props: {
    deviceId?: string;
    deviceName?: string;
    deviceModel?: string;
    osVersion?: string;
    appVersion?: string;
  }): void {
    if (props.deviceId !== undefined) this._props.deviceId = props.deviceId;
    if (props.deviceName !== undefined) this._props.deviceName = props.deviceName;
    if (props.deviceModel !== undefined) this._props.deviceModel = props.deviceModel;
    if (props.osVersion !== undefined) this._props.osVersion = props.osVersion;
    if (props.appVersion !== undefined) this._props.appVersion = props.appVersion;
    this._props.updatedAt = new Date();
  }

  reassignToUser(userId: UserId): void {
    if (this._props.userId.equals(userId)) return;
    
    const oldUserId = this._props.userId.value;
    const wasActive = this._props.isActive;

    if (wasActive) {
      this.addEvent(
        new UserDeviceDeactivated(
          this.id.value,
          {
            userId: oldUserId,
            deviceToken: this.deviceToken,
          },
        ),
      );
    }

    this._props.userId = userId;
    this._props.updatedAt = new Date();

    if (wasActive) {
      this.addEvent(
        new UserDeviceRegistered(
          this.id.value,
          {
            userId: userId.value,
            deviceToken: this.deviceToken,
            platform: this.platform,
            deviceId: this.deviceId,
          },
        ),
      );
    }
  }

  markAsUsed(): void {
    this._props.lastUsedAt = new Date();
    this._props.updatedAt = new Date();
  }

  deactivate(): void {
    if (!this._props.isActive) return;
    this._props.isActive = false;
    this._props.updatedAt = new Date();

    this.addEvent(
      new UserDeviceDeactivated(
        this.id.value,
        {
          userId: this.userId.value,
          deviceToken: this.deviceToken,
        },
      ),
    );
  }

  reactivate(): void {
    const wasInactive = !this._props.isActive;
    this._props.isActive = true;
    this._props.lastActiveAt = new Date();
    this._props.updatedAt = new Date();

    if (wasInactive) {
      this.addEvent(
        new UserDeviceRegistered(
          this.id.value,
          {
            userId: this.userId.value,
            deviceToken: this.deviceToken,
            platform: this.platform,
            deviceId: this.deviceId,
          },
        ),
      );
    }
  }

  isStale(daysThreshold: number = 90): boolean {
    const now = Date.now();
    const lastActive = this._props.lastActiveAt.getTime();
    const daysSinceActive = (now - lastActive) / (1000 * 60 * 60 * 24);
    return daysSinceActive > daysThreshold;
  }

  // Getters
  override get id(): UserDeviceId {
    return this._props.id;
  }
  get userId(): UserId {
    return this._props.userId;
  }
  get deviceId(): string | null {
    return this._props.deviceId;
  }
  get deviceToken(): string {
    return this._props.deviceToken;
  }
  get platform(): DevicePlatform {
    return this._props.platform;
  }
  get tokenProvider(): TokenProvider {
    return this._props.tokenProvider;
  }
  get isActive(): boolean {
    return this._props.isActive;
  }
  get lastActiveAt(): Date {
    return this._props.lastActiveAt;
  }
  get lastUsedAt(): Date | null {
    return this._props.lastUsedAt;
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get updatedAt(): Date {
    return this._props.updatedAt;
  }
  get deletedAt(): Date | null {
    return this._props.deletedAt;
  }
  override get version(): number {
    return this._props.version;
  }

  get deviceName(): string | null {
    return this._props.deviceName;
  }

  get deviceModel(): string | null {
    return this._props.deviceModel;
  }

  get osVersion(): string | null {
    return this._props.osVersion;
  }

  get appVersion(): string | null {
    return this._props.appVersion;
  }

  get firstSeenAt(): Date {
    return this._props.firstSeenAt;
  }

  toObject(): UserDeviceProps {
    return {
      ...this._props,
    };
  }
}

