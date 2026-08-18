import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { CampaignStatus } from '@shared/domain/enums';

import { CampaignCompletedEvent, CampaignPublishedEvent } from '../events';
import { InvalidCampaignTransitionException } from '../exceptions/promotion.exceptions';
import { CampaignBudget, CampaignId, ValidityWindow } from '../value-objects';

export interface CampaignTargeting {
  targetSegment: string[];
  targetCountries: string[];
  targetCustomerTypes: string[];
}

export interface PromotionCampaignProps {
  id: CampaignId;
  name: string;
  description: string | null;
  targeting: CampaignTargeting;
  budget: CampaignBudget;
  schedule: ValidityWindow;
  status: CampaignStatus;
  maxRedemptions: number | null;
  totalRedemptions: number;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
  createdBy: string;
  updatedBy: string | null;
  publishedBy: string | null;
  version: number;
}

export class PromotionCampaign extends BaseAggregateRoot<PromotionCampaignProps> {
  private constructor(private readonly _props: PromotionCampaignProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(data: {
    name: string;
    description?: string;
    targeting: CampaignTargeting;
    budget: CampaignBudget;
    schedule: ValidityWindow;
    createdBy: string;
    maxRedemptions?: number;
  }): PromotionCampaign {
    const campaign = new PromotionCampaign({
      id: CampaignId.create(),
      name: data.name,
      description: data.description ?? null,
      targeting: data.targeting,
      budget: data.budget,
      schedule: data.schedule,
      status: CampaignStatus.DRAFT,
      maxRedemptions: data.maxRedemptions ?? null,
      totalRedemptions: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      publishedAt: null,
      createdBy: data.createdBy,
      updatedBy: null,
      publishedBy: null,
      version: 1,
    });
    return campaign;
  }

  static rehydrate(props: PromotionCampaignProps): PromotionCampaign {
    return new PromotionCampaign(props);
  }

  get id(): CampaignId {
    return this._props.id;
  }
  get status(): CampaignStatus {
    return this._props.status;
  }
  get name(): string {
    return this._props.name;
  }
  get budget(): CampaignBudget {
    return this._props.budget;
  }
  get schedule(): ValidityWindow {
    return this._props.schedule;
  }

  get description(): string | null {
    return this._props.description;
  }

  get targeting(): CampaignTargeting {
    return this._props.targeting;
  }

  get maxRedemptions(): number | null {
    return this._props.maxRedemptions;
  }

  get totalRedemptions(): number {
    return this._props.totalRedemptions;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  get publishedAt(): Date | null {
    return this._props.publishedAt;
  }

  get createdBy(): string {
    return this._props.createdBy;
  }

  get updatedBy(): string | null {
    return this._props.updatedBy;
  }

  get publishedBy(): string | null {
    return this._props.publishedBy;
  }

  override get version(): number {
    return this._props.version;
  }

  override getOriginalState(): PromotionCampaignProps {
    return { ...this._props };
  }

  publish(adminId: string): void {
    if (this._props.status !== CampaignStatus.DRAFT) {
      throw new InvalidCampaignTransitionException({
        from: this._props.status,
        to: CampaignStatus.SCHEDULED,
      });
    }

    // In a real system, we'd check if there's at least one promo code here
    // but that depends on the codes, which are separate aggregates.

    this._props.status = CampaignStatus.SCHEDULED;
    this._props.publishedAt = new Date();
    this._props.publishedBy = adminId;
    this._props.updatedAt = new Date();
    this._props.updatedBy = adminId;

    this.addEvent(
      new CampaignPublishedEvent(this.id.value, {
        name: this._props.name,
        startDate: this._props.schedule.validFrom,
        endDate: this._props.schedule.validUntil,
      }),
    );
  }

  activate(): void {
    if (this._props.status !== CampaignStatus.SCHEDULED) {
      throw new InvalidCampaignTransitionException({
        from: this._props.status,
        to: CampaignStatus.ACTIVE,
      });
    }
    this._props.status = CampaignStatus.ACTIVE;
    this._props.updatedAt = new Date();
  }

  pause(): void {
    if (this._props.status !== CampaignStatus.ACTIVE) {
      throw new InvalidCampaignTransitionException({
        from: this._props.status,
        to: CampaignStatus.PAUSED,
      });
    }
    this._props.status = CampaignStatus.PAUSED;
    this._props.updatedAt = new Date();
  }

  resume(): void {
    if (this._props.status !== CampaignStatus.PAUSED) {
      throw new InvalidCampaignTransitionException({
        from: this._props.status,
        to: CampaignStatus.ACTIVE,
      });
    }
    this._props.status = CampaignStatus.ACTIVE;
    this._props.updatedAt = new Date();
  }

  complete(reason: 'SCHEDULE_ENDED' | 'BUDGET_EXHAUSTED'): void {
    if ([CampaignStatus.COMPLETED, CampaignStatus.CANCELLED].includes(this._props.status)) {
      return;
    }
    this._props.status = CampaignStatus.COMPLETED;
    this._props.updatedAt = new Date();

    this.addEvent(
      new CampaignCompletedEvent(this.id.value, {
        totalRedemptions: this._props.totalRedemptions,
      }),
    );
  }

  cancel(adminId: string): void {
    if (this._props.status === CampaignStatus.COMPLETED) {
      throw new InvalidCampaignTransitionException({
        from: this._props.status,
        to: CampaignStatus.CANCELLED,
      });
    }
    this._props.status = CampaignStatus.CANCELLED;
    this._props.updatedAt = new Date();
    this._props.updatedBy = adminId;
  }

  update(data: {
    name?: string;
    description?: string;
    targeting?: CampaignTargeting;
    budget?: CampaignBudget;
    schedule?: ValidityWindow;
    updatedBy: string;
  }): void {
    if (![CampaignStatus.DRAFT, CampaignStatus.SCHEDULED].includes(this._props.status)) {
      throw new InvalidCampaignTransitionException({
        from: this._props.status,
        to: this._props.status,
      });
    }

    if (data.name) this._props.name = data.name;
    if (data.description !== undefined) this._props.description = data.description;
    if (data.targeting) this._props.targeting = data.targeting;
    if (data.budget) this._props.budget = data.budget;
    if (data.schedule) this._props.schedule = data.schedule;

    this._props.updatedAt = new Date();
    this._props.updatedBy = data.updatedBy;
  }

  toObject(): PromotionCampaignProps {
    return { ...this._props };
  }
}

