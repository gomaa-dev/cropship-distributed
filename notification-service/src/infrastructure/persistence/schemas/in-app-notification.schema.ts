// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class InAppNotificationDocument extends Document {
  @Prop({ required: true }) _id: string;
  @Prop() userId: string;
  @Prop() dispatchId: string;
  @Prop() eventCode: string;
  @Prop() category: string;
  @Prop() aggregateId: string;
  @Prop() title: string;
  @Prop() body: string;
  @Prop() actionUrl: string;
  @Prop() isRead: boolean;
  @Prop() readAt: Date;
  @Prop() dismissedAt: Date;
  @Prop() expiresAt: Date;
  @Prop() createdAt: Date;
}
export const InAppNotificationSchema = SchemaFactory.createForClass(InAppNotificationDocument);

