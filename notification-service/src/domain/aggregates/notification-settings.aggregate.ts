import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { NotificationChannel } from '../enums/notification-channel.enum';

import { SettingsId } from './value-objects/settings-id.vo';

import { NotificationInvalidStateException } from '../exceptions/notification.exceptions';

export interface NotificationPreferenceProps {
  eventCode: string;
  channel: NotificationChannel;
  enabled: boolean;
}

export interface NotificationSettingsProps {
  id: SettingsId;
  userId: UserId;

  preferences: NotificationPreferenceProps[];

  quietHoursEnabled: boolean;
  quietHoursStart: number | null; // Minutes from midnight
  quietHoursEnd: number | null; // Minutes from midnight
  timezone: string;

  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export interface CreateNotificationSettingsCommand {
  userId: UserId;
  preferences?: NotificationPreferenceProps[];
  quietHoursEnabled?: boolean;
  quietHoursStart?: number | null;
  quietHoursEnd?: number | null;
  timezone?: string;
}

export interface UpdateNotificationSettingsCommand {
  preferences?: NotificationPreferenceProps[];
  quietHoursEnabled?: boolean;
  quietHoursStart?: number | null;
  quietHoursEnd?: number | null;
  timezone?: string;
}

export class NotificationSettings extends BaseAggregateRoot<NotificationSettingsProps> {
  private _props: NotificationSettingsProps;

  private constructor(props: NotificationSettingsProps) {
    super();
    this._props = props;
    this.hydrateVersion(props.version);
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): NotificationSettingsProps {
    return {
      ...this._props,
      preferences: [...this._props.preferences.map((p) => ({ ...p }))],
    };
  }

  // ==================== FACTORY ====================

  static create(command: CreateNotificationSettingsCommand): NotificationSettings {
    const now = new Date();

    if (command.quietHoursStart !== undefined && command.quietHoursStart !== null) {
      if (command.quietHoursStart < 0 || command.quietHoursStart > 1440) {
        throw new NotificationInvalidStateException({
          message: 'quietHoursStart must be between 0 and 1440',
        });
      }
    }
    if (command.quietHoursEnd !== undefined && command.quietHoursEnd !== null) {
      if (command.quietHoursEnd < 0 || command.quietHoursEnd > 1440) {
        throw new NotificationInvalidStateException({
          message: 'quietHoursEnd must be between 0 and 1440',
        });
      }
    }
    const isEqualRange =
      command.quietHoursStart != null &&
      command.quietHoursEnd != null &&
      command.quietHoursStart === command.quietHoursEnd;

    const quietHoursEnabled = isEqualRange ? false : (command.quietHoursEnabled ?? false);

    return new NotificationSettings({
      id: SettingsId.create(),
      userId: command.userId,
      preferences: command.preferences ?? [],
      quietHoursEnabled: quietHoursEnabled,
      quietHoursStart: command.quietHoursStart ?? null,
      quietHoursEnd: command.quietHoursEnd ?? null,
      timezone: command.timezone ?? 'UTC',
      createdAt: now,
      updatedAt: now,
      version: 1,
    });
  }

  static rehydrate(props: NotificationSettingsProps): NotificationSettings {
    return new NotificationSettings(props);
  }

  update(command: UpdateNotificationSettingsCommand): void {
    if (command.quietHoursStart !== undefined && command.quietHoursStart !== null) {
      if (command.quietHoursStart < 0 || command.quietHoursStart > 1440) {
        throw new NotificationInvalidStateException({
          message: 'quietHoursStart must be between 0 and 1440',
        });
      }
    }
    if (command.quietHoursEnd !== undefined && command.quietHoursEnd !== null) {
      if (command.quietHoursEnd < 0 || command.quietHoursEnd > 1440) {
        throw new NotificationInvalidStateException({
          message: 'quietHoursEnd must be between 0 and 1440',
        });
      }
    }

    if (command.preferences !== undefined) {
      // Merge or replace preferences?
      // For simplicity, let's replace for now, or implement a merge logic
      this._props.preferences = command.preferences;
    }

    if (command.quietHoursEnabled !== undefined)
      this._props.quietHoursEnabled = command.quietHoursEnabled;
    if (command.quietHoursStart !== undefined)
      this._props.quietHoursStart = command.quietHoursStart;
    if (command.quietHoursEnd !== undefined) this._props.quietHoursEnd = command.quietHoursEnd;
    if (command.timezone !== undefined) this._props.timezone = command.timezone;

    this._props.updatedAt = new Date();
  }

  updatePreference(eventCode: string, channel: NotificationChannel, enabled: boolean): void {
    const index = this._props.preferences.findIndex(
      (p) => p.eventCode === eventCode && p.channel === channel,
    );

    if (index >= 0) {
      this._props.preferences[index].enabled = enabled;
    } else {
      this._props.preferences.push({ eventCode, channel, enabled });
    }

    this._props.updatedAt = new Date();
  }

  canReceiveNow(date: Date = new Date()): boolean {
    if (
      !this._props.quietHoursEnabled ||
      this._props.quietHoursStart === null ||
      this._props.quietHoursEnd === null
    ) {
      return true;
    }

    const userMinutes = this.getUserMinutesFromMidnight(date, this._props.timezone);
    return !this.isInQuietHours(
      userMinutes,
      this._props.quietHoursStart,
      this._props.quietHoursEnd,
    );
  }

  calculateDelayUntilCanReceive(now: Date = new Date()): number {
    if (!this.canReceiveNow(now)) {
      const userMinutes = this.getUserMinutesFromMidnight(now, this._props.timezone);
      const endMinutes = this._props.quietHoursEnd!;

      let minutesToWait = 0;
      // end time is later today
      if (endMinutes > userMinutes) {
        minutesToWait = endMinutes - userMinutes;
      } else {
        // tomorrow (crosses midnight)
        minutesToWait = 1440 - userMinutes + endMinutes;
      }
      // Returns the delay in milliseconds
      return minutesToWait * 60000;
    }
    return 0;
  }

  private getUserMinutesFromMidnight(date: Date, timezone: string): number {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '0');
    const minute = parseInt(parts.find((p) => p.type === 'minute')?.value || '0');

    return hour * 60 + minute;
  }

  private isInQuietHours(minutes: number, start: number, end: number): boolean {
    if (start < end) {
      return minutes >= start && minutes < end;
    }
    // Crosses midnight (e.g., 22:00 to 07:00)
    return minutes >= start || minutes < end;
  }

  isEnabled(eventCode: string, channel: NotificationChannel): boolean {
    const preference = this._props.preferences.find(
      (p) => p.eventCode === eventCode && p.channel === channel,
    );

    // If no specific preference exists, we default to 'enabled: true'
    return preference ? preference.enabled : true;
  }

  // Getters
  override get id(): SettingsId {
    return this._props.id;
  }
  get userId(): UserId {
    return this._props.userId;
  }
  get preferences(): NotificationPreferenceProps[] {
    return [...this._props.preferences];
  }
  get quietHoursEnabled(): boolean {
    return this._props.quietHoursEnabled;
  }
  get quietHoursStart(): number | null {
    return this._props.quietHoursStart;
  }
  get quietHoursEnd(): number | null {
    return this._props.quietHoursEnd;
  }
  get timezone(): string {
    return this._props.timezone;
  }
  get createdAt(): Date {
    return new Date(this._props.createdAt);
  }
  get updatedAt(): Date {
    return new Date(this._props.updatedAt);
  }

  toObject(): NotificationSettingsProps {
    return {
      ...this._props,
      id: this.id,
      userId: this.userId,
      preferences: this.preferences,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

