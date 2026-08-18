// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class NotificationTemplateDocument extends Document {
  @Prop({ required: true }) _id: string;
  @Prop() name: string;
  @Prop() eventCode: string;
  @Prop() priority: string;
  @Prop() channels: string[];
  @Prop() category: string;
  @Prop() actionUrlPattern: string;
  @Prop() isMandatory: boolean;
  @Prop() isActive: boolean;
  @Prop({ type: [{}] }) translations: any[];
}
export const NotificationTemplateSchema = SchemaFactory.createForClass(NotificationTemplateDocument);

