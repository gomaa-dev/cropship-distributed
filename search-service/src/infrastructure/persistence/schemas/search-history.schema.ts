// @ts-nocheck
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SearchHistoryDocument = SearchHistory & Document;

@Schema()
export class SearchHistory {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  searchTerm: string;

  @Prop({ default: 0 })
  resultCount: number;

  @Prop({ default: Date.now })
  searchedAt: Date;
}

export const SearchHistorySchema = SchemaFactory.createForClass(SearchHistory);

