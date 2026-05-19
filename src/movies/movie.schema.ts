import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MovieDocument = Movie & Document;

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret: Record<string, unknown>) => {
      ret.id = ret._id;
      delete ret._id;
      return ret;
    },
  },
})
export class Movie {
  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ type: [String], required: true, index: true })
  genre!: string[];

  @Prop({ required: true })
  year!: number;

  @Prop({ required: true, min: 0, max: 10 })
  rating!: number;

  @Prop({ default: 0 })
  views!: number;

  @Prop({ required: true })
  duration!: number;

  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  director!: string;

  @Prop({ type: [String], default: [] })
  cast!: string[];

  @Prop({ default: '' })
  poster!: string;

  @Prop({ default: '' })
  backdrop!: string;

  @Prop({ default: false, index: true })
  featured!: boolean;

  @Prop({ default: false, index: true })
  trending!: boolean;

  @Prop({ default: false, index: true })
  topRated!: boolean;
}

export const MovieSchema = SchemaFactory.createForClass(Movie);
