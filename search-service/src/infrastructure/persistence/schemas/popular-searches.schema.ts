// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PopularSearchesDocument = PopularSearches & Document;

@Schema()
export class PopularSearches {
  @Prop({ required: true, unique: true })
  searchTerm: string;

  @Prop({ default: 1 })
  count: number;

  @Prop({ default: Date.now })
  lastSearchedAt: Date;
}

export const PopularSearchesSchema = SchemaFactory.createForClass(PopularSearches);

