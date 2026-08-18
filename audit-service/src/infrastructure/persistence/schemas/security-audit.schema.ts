// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'security_audits' })
export class SecurityAuditDocument extends Document {
  @Prop({ type: String, required: true })
  id: string;

  @Prop({ type: String, required: true })
  eventType: string;

  @Prop({ type: String })
  userId: string;

  @Prop({ type: String })
  email: string;

  @Prop({ type: Boolean, required: true })
  success: boolean;

  @Prop({ type: String })
  ipAddress: string;

  @Prop({ type: String })
  userAgent: string;

  @Prop({ type: String })
  failureReason: string;

  @Prop({ type: Date, required: true })
  occurredAt: Date;
}

export const SecurityAuditSchema = SchemaFactory.createForClass(SecurityAuditDocument);

