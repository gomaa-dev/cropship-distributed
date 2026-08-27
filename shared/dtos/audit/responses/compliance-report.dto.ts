export class ComplianceReportDto {
  reportId: string;
  type: string;
  generatedAt: Date;
  period: {
    start: Date;
    end: Date;
  };
  summary: {
    totalCriticalEvents: number;
    totalSecurityEvents: number;
    totalActivityLogs: number;
    eventsByType: Record<string, number>;
  };
  integrityStatus: {
    chainValid: boolean;
    lastVerifiedAt: Date;
  };
  notableEvents: any[];
  notes?: string;
}
