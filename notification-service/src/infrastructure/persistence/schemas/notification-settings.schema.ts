// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class NotificationSettingsDocument extends Document {
  @Prop({ required: true }) _id: string;
  @Prop() userId: string;
  @Prop({ type: [{}] }) preferences: any[];
  @Prop() quietHoursEnabled: boolean;
  @Prop() quietHoursStart: string;
  @Prop() quietHoursEnd: string;
  @Prop() timezone: string;
}
export const NotificationSettingsSchema = SchemaFactory.createForClass(NotificationSettingsDocument);

