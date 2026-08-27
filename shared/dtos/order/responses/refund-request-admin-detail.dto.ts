import { ApiProperty } from '@nestjs/swagger';
import { RefundReasonCategory, RefundRequestStatus } from '@shared/domain/enums';

export class RefundAuditTrailItemDto {
  @ApiProperty() action: string;
  @ApiProperty() actor: string;
  @ApiProperty() timestamp: string;
}

export class RefundRequestAdminDetailDto {
  @ApiProperty() id: string;
  @ApiProperty() orderId: string;
  @ApiProperty() orderNumber: string;
  @ApiProperty({ required: false }) paymentId?: string | null;
  
  @ApiProperty()
  customer: {
    id: string;
    name: string;
    email: string;
  };

  @ApiProperty() amount: number;
  @ApiProperty() amountFormatted: string;
  @ApiProperty({ enum: RefundRequestStatus }) status: RefundRequestStatus;
  @ApiProperty({ enum: RefundReasonCategory }) reasonCategory: RefundReasonCategory;
  @ApiProperty({ required: false }) reasonDetails?: string | null;
  @ApiProperty({ required: false }) notes?: string | null;
  @ApiProperty({ required: false }) restockingFee?: number | null;
  @ApiProperty() requestedBy: string;
  @ApiProperty({ required: false }) approvedBy?: string | null;
  @ApiProperty({ required: false }) rejectedBy?: string | null;
  @ApiProperty({ required: false }) rejectionReason?: string | null;
  @ApiProperty() createdAt: string;
  @ApiProperty({ required: false }) processedAt?: string | null;
  
  @ApiProperty({ type: [RefundAuditTrailItemDto] })
  auditTrail: RefundAuditTrailItemDto[];
}
