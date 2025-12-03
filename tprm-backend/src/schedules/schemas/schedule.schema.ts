import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ScheduleDocument = Schedule & Document;

@Schema({ timestamps: true })
export class Schedule {
  @Prop({ type: Types.ObjectId, ref: 'Vendor', required: true })
  vendorId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Engagement', required: true })
  engagementId: Types.ObjectId;

  @Prop({ required: true })
  questionnaireTemplateId: string;

  @Prop({
    enum: ['ANNUAL', 'QUARTERLY', 'MONTHLY', 'AD_HOC'],
    default: 'ANNUAL',
  })
  frequency: string;

  @Prop({ type: Date, required: true })
  startDate: Date;

  @Prop({ type: Date, required: true })
  nextRunDate: Date;

  @Prop({ required: true })
  ownerUserId: string;

  @Prop({ enum: ['VENDOR', 'INTERNAL'], default: 'VENDOR' })
  scheduleType: string;

  @Prop({ default: true })
  active: boolean;
}

export const ScheduleSchema = SchemaFactory.createForClass(Schedule);
