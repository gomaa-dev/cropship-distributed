// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'critical_audits' })
export class CriticalAuditDocument extends Document {
  @Prop({ type: String, required: true })
  id: string;

  @Prop({ type: String, required: true })
  action: string;

  @Prop({ type: String, required: true })
  targetType: string;

  @Prop({ type: String, required: true })
  targetId: string;

  @Prop({ type: String })
  actorId: string;

  @Prop({ type: String })
  actorEmail: string;

  @Prop({ type: MongooseSchema.Types.Mixed })
  details: any;

  @Prop({ type: MongooseSchema.Types.Mixed })
  previousState: any;

  @Prop({ type: MongooseSchema.Types.Mixed })
  newState: any;

  @Prop({ type: String })
  ipAddress: string;

  @Prop({ type: String })
  userAgent: string;

  @Prop({ type: Date, required: true })
  occurredAt: Date;

  @Prop({ type: String })
  hash: string;
}

export const CriticalAuditSchema = SchemaFactory.createForClass(CriticalAuditDocument);

