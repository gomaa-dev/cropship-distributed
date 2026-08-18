// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ collection: 'activity_logs' })
export class ActivityLogDocument extends Document {
  @Prop({ type: String, required: true })
  id: string;

  @Prop({ type: String, required: true })
  userId: string;

  @Prop({ type: String, required: true })
  action: string;

  @Prop({ type: String, required: true })
  resource: string;

  @Prop({ type: String, required: true })
  resourceId: string;

  @Prop({ type: String, required: true })
  status: string;

  @Prop({ type: MongooseSchema.Types.Mixed })
  details: any;

  @Prop({ type: Date, required: true })
  occurredAt: Date;
}

export const ActivityLogSchema = SchemaFactory.createForClass(ActivityLogDocument);

