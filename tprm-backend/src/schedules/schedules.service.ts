import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Schedule, ScheduleDocument } from './schemas/schedule.schema';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { AssessmentsService } from '../assessments/assessments.service'; // dY`^
import { QuestionnairesService } from '../questionnaires/questionnaires.service';

@Injectable()
export class SchedulesService {
  constructor(
    @InjectModel(Schedule.name)
    private readonly scheduleModel: Model<ScheduleDocument>,
    private readonly assessmentsService: AssessmentsService, // dY`^
    private readonly questionnairesService: QuestionnairesService,
  ) {}

  async create(dto: CreateScheduleDto) {
    if (!Types.ObjectId.isValid(dto.vendorId)) {
      throw new BadRequestException('Invalid vendorId');
    }
    if (!Types.ObjectId.isValid(dto.engagementId)) {
      throw new BadRequestException('Invalid engagementId');
    }
    if (!dto.questionnaireTemplateId?.trim()) {
      throw new BadRequestException('questionnaireTemplateId is required');
    }

    const start = new Date(dto.startDate);
    if (isNaN(start.getTime())) {
      throw new BadRequestException('Invalid startDate');
    }

    const nextRunDate = start;
    const template = await this.questionnairesService.findByIdOrKey(
      dto.questionnaireTemplateId.trim(),
    );
    const templateId =
      template.questionnaireId ||
      (template as any)._id?.toString() ||
      dto.questionnaireTemplateId.trim();

    // 1�,?��� create the schedule
    const schedule = await this.scheduleModel.create({
      vendorId: new Types.ObjectId(dto.vendorId),
      engagementId: new Types.ObjectId(dto.engagementId),
      questionnaireTemplateId: templateId,
      frequency: dto.frequency || 'ANNUAL',
      startDate: start,
      nextRunDate,
      ownerUserId: dto.ownerUserId,
      scheduleType: dto.scheduleType || 'VENDOR',
      active: true,
    });

    // 2�,?��� create assessment automatically for this schedule
    await this.assessmentsService.createForSchedule({
      vendorId: dto.vendorId,
      engagementId: dto.engagementId,
      scheduleId: schedule._id.toString(),
      questionnaireTemplateId: templateId,
    });

    return schedule.toObject();
  }

  findAll() {
    return this.scheduleModel.find().lean();
  }
}
