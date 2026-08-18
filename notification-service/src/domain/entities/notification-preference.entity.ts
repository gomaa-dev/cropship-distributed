// @ts-nocheck
export interface NotificationPreferenceProps {
  id: string;
  settingsId: string;
  eventCode: string;
  channel: string;
  enabled: boolean;
}
export class NotificationPreference {
  public id: string;
  public settingsId: string;
  public eventCode: string;
  public channel: string;
  public enabled: boolean;
  constructor(props: NotificationPreferenceProps) {
    Object.assign(this, props);
  }
}
