import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FindingDocument = Finding & Document;

@Schema({ timestamps: true })
export class Finding {
  @Prop({ type: Types.ObjectId, ref: 'Assessment', required: true })
  assessmentId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({ enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'LOW' })
  severity: string;

  @Prop({ enum: ['OPEN', 'IN_PROGRESS', 'CLOSED'], default: 'OPEN' })
  status: string;
}

export const FindingSchema = SchemaFactory.createForClass(Finding);
