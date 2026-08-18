// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductIndexDocument = ProductIndex & Document;

@Schema({ timestamps: true })
export class ProductIndex {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  categoryId: string;

  @Prop({ required: true })
  categoryName: string;

  @Prop([String])
  tags: string[];

  @Prop()
  imageUrl: string;

  @Prop({ default: 0 })
  rating: number;

  @Prop({ default: true })
  inStock: boolean;

  @Prop({ default: 0 })
  quantity: number;

  @Prop()
  sku: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const ProductIndexSchema = SchemaFactory.createForClass(ProductIndex);

