// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StockAlertDocument = StockAlert & Document;

@Schema({ timestamps: true })
export class StockAlert {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  customerId: string;

  @Prop({ required: true })
  productId: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  notifiedAt: Date;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const StockAlertSchema = SchemaFactory.createForClass(StockAlert);

