import { AuditId } from '../value-objects/audit-id.vo';

export interface AuditSummaryProps {
  id: AuditId;
  period: string;
  eventCounts: Record<string, number>;
  topActors: Record<string, number>;
  anomalyPatterns?: any;
  geographicDistribution?: any;
  createdAt: Date;
}

export class AuditSummary {
  private constructor(private readonly props: AuditSummaryProps) {
    Object.freeze(this.props);
    Object.freeze(this);
  }

  static create(params: {
    period: string;
    eventCounts: Record<string, number>;
    topActors: Record<string, number>;
    anomalyPatterns?: any;
    geographicDistribution?: any;
  }): AuditSummary {
    return new AuditSummary({
      id: AuditId.create(),
      ...params,
      createdAt: new Date(),
    });
  }

  static rehydrate(props: AuditSummaryProps): AuditSummary {
    return new AuditSummary(props);
  }

  get id(): AuditId { return this.props.id; }
  get period(): string { return this.props.period; }
  get eventCounts(): Record<string, number> { return this.props.eventCounts; }
  get topActors(): Record<string, number> { return this.props.topActors; }
  get anomalyPatterns(): any { return this.props.anomalyPatterns; }
  get geographicDistribution(): any { return this.props.geographicDistribution; }
  get createdAt(): Date { return this.props.createdAt; }
}
