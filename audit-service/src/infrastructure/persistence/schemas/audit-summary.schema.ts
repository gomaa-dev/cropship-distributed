// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'audit_summaries' })
export class AuditSummaryDocument extends Document {
  @Prop({ type: String, required: true })
  date: string;

  @Prop({ type: Number, default: 0 })
  criticalCount: number;

  @Prop({ type: Number, default: 0 })
  securitySuccessCount: number;

  @Prop({ type: Number, default: 0 })
  securityFailureCount: number;

  @Prop({ type: Number, default: 0 })
  activityCount: number;
}

export const AuditSummarySchema = SchemaFactory.createForClass(AuditSummaryDocument);

