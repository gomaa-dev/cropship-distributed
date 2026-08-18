import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { SocialProviderId, SocialProviderLinkId, SocialProviderType } from '../value-objects/social-provider.vo';
import { SocialProviderLinkedEvent, SocialLoginCompletedEvent } from '../events';

export interface SocialProviderLinkProps {
  id: SocialProviderLinkId;
  userId: UserId;
  providerType: SocialProviderType;
  providerUserId: SocialProviderId;
  linkedAt: Date;
  updatedAt: Date;
  version: number;
}

export class SocialProviderLink extends BaseAggregateRoot<SocialProviderLinkProps> {
  private constructor(private readonly _props: SocialProviderLinkProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(command: {
    userId: UserId;
    providerType: SocialProviderType;
    providerUserId: string;
  }): SocialProviderLink {
    const link = new SocialProviderLink({
      id: SocialProviderLinkId.create(),
      userId: command.userId,
      providerType: command.providerType,
      providerUserId: SocialProviderId.fromString(command.providerUserId),
      linkedAt: new Date(),
      updatedAt: new Date(),
      version: 1,
    });

    const aggregateId = link.id.toString();
    link.addEvent(new SocialProviderLinkedEvent(aggregateId, {
      providerType: command.providerType.toString(),
      providerUserId: command.providerUserId,
    }));

    return link;
  }

  static rehydrate(props: SocialProviderLinkProps): SocialProviderLink {
    return new SocialProviderLink(props);
  }

  completeLogin(isNewUser: boolean, wasAutoLinked: boolean): void {
    const aggregateId = this.id.toString();
    this.addEvent(new SocialLoginCompletedEvent(aggregateId, {
      providerType: this._props.providerType.toString(),
      isNewUser,
      wasAutoLinked,
    }));
  }

  get id(): SocialProviderLinkId {
    return this._props.id;
  }

  get userId(): UserId {
    return this._props.userId;
  }

  get providerType(): SocialProviderType {
    return this._props.providerType;
  }

  get providerUserId(): SocialProviderId {
    return this._props.providerUserId;
  }

  get linkedAt(): Date {
    return this._props.linkedAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  override get version(): number {
    return this._props.version;
  }

  toObject(): SocialProviderLinkProps {
    return { ...this._props };
  }

  getOriginalState(): SocialProviderLinkProps {
    return { ...this._props };
  }
}

