import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AssessmentDocument = Assessment & Document;

@Schema({ timestamps: true })
export class Assessment {
  @Prop({ type: Types.ObjectId, ref: 'Schedule', required: true })
  scheduleId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Vendor', required: true })
  vendorId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Engagement', required: true })
  engagementId: Types.ObjectId;

  @Prop({
    enum: [
      'NOT_STARTED',
      'IN_PROGRESS',
      'SUBMITTED',
      'UNDER_REVIEW',
      'COMPLETED',
    ],
    default: 'NOT_STARTED',
  })
  status: string;

  @Prop({ type: Number, default: 0 })
  overallScore: number;

  @Prop({
    enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    default: 'LOW',
  })
  riskRating: string;
}

export const AssessmentSchema = SchemaFactory.createForClass(Assessment);
