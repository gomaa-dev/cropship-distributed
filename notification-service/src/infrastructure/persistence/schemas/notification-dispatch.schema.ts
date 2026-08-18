// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class NotificationDispatchDocument extends Document {
  @Prop({ required: true }) _id: string;
  @Prop() templateId: string;
  @Prop() userId: string;
  @Prop() eventId: string;
  @Prop() aggregateId: string;
  @Prop() idempotencyKey: string;
  @Prop() correlationId: string;
  @Prop({ type: MongooseSchema.Types.Mixed }) eventPayload: any;
  @Prop() hydratedTitle: string;
  @Prop() hydratedBody: string;
  @Prop() status: string;
  @Prop() priority: string;
  @Prop() scheduledFor: Date;
  @Prop({ type: [{}] }) deliveryAttempts: any[];
  @Prop() createdAt: Date;
  @Prop() completedAt: Date;
}
export const NotificationDispatchSchema = SchemaFactory.createForClass(NotificationDispatchDocument);

