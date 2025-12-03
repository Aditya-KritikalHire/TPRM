import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type EngagementDocument = Engagement & Document;

@Schema({ timestamps: true })
export class Engagement {
  @Prop({ type: Types.ObjectId, ref: 'Vendor', required: true })
  vendorId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop()
  scope?: string;

  @Prop()
  security?: string;

  @Prop()
  data?: string;

  @Prop({ enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'LOW' })
  inherentRiskLevel: string;

  @Prop({ type: Number, default: 0 })
  inherentRiskScore: number;

  @Prop({ enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' })
  status: string;
}

export const EngagementSchema = SchemaFactory.createForClass(Engagement);
