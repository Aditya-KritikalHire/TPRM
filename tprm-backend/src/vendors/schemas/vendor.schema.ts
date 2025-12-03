import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type VendorDocument = Vendor & Document;

@Schema({ timestamps: true })
export class Vendor {
  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  // Inherent risk and tiering
  @Prop({ enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'LOW' })
  inherentRiskLevel: string;

  @Prop({ type: Number, default: 0 })
  inherentRiskScore: number;

  @Prop({ enum: ['TIER_1', 'TIER_2', 'TIER_3'], default: 'TIER_3' })
  tier: string;

  @Prop({ lowercase: true, trim: true })
  loginEmail?: string;
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);
