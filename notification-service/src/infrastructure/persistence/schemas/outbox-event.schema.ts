// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class OutboxEventDocument extends Document {
  @Prop({ required: true }) _id: string;
  @Prop() eventType: string;
  @Prop() aggregateId: string;
  @Prop() aggregateType: string;
  @Prop({ type: Object }) payload: any;
  @Prop() published: boolean;
}
export const OutboxEventSchema = SchemaFactory.createForClass(OutboxEventDocument);

