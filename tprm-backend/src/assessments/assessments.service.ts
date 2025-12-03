import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { ReviewAssessmentDto } from './dto/review-assessment.dto';
import { SubmitAnswersDto } from './dto/submit-answers.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { Assessment, AssessmentDocument } from './schemas/assessment.schema';
import {
  AssessmentResponse,
  AssessmentResponseDocument,
} from './schemas/assessment-response.schema';
import { QuestionnairesService } from '../questionnaires/questionnaires.service';

@Injectable()
export class AssessmentsService {
  constructor(
    @InjectModel(Assessment.name)
    private readonly assessmentModel: Model<AssessmentDocument>,
    @InjectModel(AssessmentResponse.name)
    private readonly responseModel: Model<AssessmentResponseDocument>,
    private readonly questionnairesService: QuestionnairesService,
  ) {}

  private ensureObjectId(id: string, label: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid ${label}`);
    }
    return new Types.ObjectId(id);
  }

  async create(dto: CreateAssessmentDto) {
    const vendorId = this.ensureObjectId(dto.vendorId, 'vendorId');
    const engagementId = this.ensureObjectId(dto.engagementId, 'engagementId');
    const scheduleId = this.ensureObjectId(dto.scheduleId, 'scheduleId');

    const assessment = await this.assessmentModel.create({
      vendorId,
      engagementId,
      scheduleId,
      status: 'NOT_STARTED',
      overallScore: 0,
      riskRating: 'LOW',
    });

    await this.createInitialResponses(
      assessment._id.toString(),
      dto.questionnaireTemplateId,
    );

    return assessment.toObject();
  }

  async createForSchedule(payload: {
    vendorId: string;
    engagementId: string;
    scheduleId: string;
    questionnaireTemplateId?: string;
  }) {
    return this.create(payload);
  }

  async findAll(params: { vendorId?: string; engagementId?: string }) {
    const filter: any = {};
    if (params.vendorId) {
      filter.vendorId = this.ensureObjectId(params.vendorId, 'vendorId');
    }
    if (params.engagementId) {
      filter.engagementId = this.ensureObjectId(
        params.engagementId,
        'engagementId',
      );
    }
    return this.assessmentModel.find(filter).lean();
  }

  async findOneWithResponses(id: string) {
    const objectId = this.ensureObjectId(id, 'assessment id');
    const assessment = await this.assessmentModel.findById(objectId).lean();
    if (!assessment) {
      throw new NotFoundException('Assessment not found');
    }
    const responses = await this.responseModel
      .find({ assessmentId: assessment._id })
      .lean();
    return { ...assessment, responses };
  }

  private async createInitialResponses(
    assessmentId: string,
    questionnaireTemplateId?: string,
  ) {
    const assessmentObjectId = this.ensureObjectId(
      assessmentId,
      'assessment id',
    );

    if (!questionnaireTemplateId) {
      // Fallback for legacy/placeholder flows
      await this.responseModel.create({
        assessmentId: assessmentObjectId,
        questionId: 'TEMPLATE_PLACEHOLDER',
        questionText: 'Placeholder question',
        answerText: '',
        evidenceUrl: '',
        score: 0,
        internalComment: '',
        questionWeight: 1,
      });
      return;
    }

    const template = await this.questionnairesService.findByIdOrKey(
      questionnaireTemplateId,
    );

    if (!template.questionnaires?.length) {
      await this.responseModel.create({
        assessmentId: assessmentObjectId,
        questionId: template.questionnaireId || 'TEMPLATE_PLACEHOLDER',
        questionText:
          template.questionnaireName ||
          `Questionnaire ${questionnaireTemplateId} - placeholder question`,
        answerText: '',
        evidenceUrl: '',
        score: 0,
        internalComment: '',
        questionWeight: 1,
      });
      return;
    }

    const responses = template.questionnaires.map((q) => ({
      assessmentId: assessmentObjectId,
      questionId: q.questionId,
      questionText: q.question,
      questionWeight: Math.min(Math.max(q.questionWeight ?? 1, 1), 3),
      answerText: '',
      evidenceUrl: '',
      score: 0,
      internalComment: '',
    }));

    await this.responseModel.insertMany(responses);
  }

  async submitAnswers(id: string, dto: SubmitAnswersDto) {
    const objectId = this.ensureObjectId(id, 'assessment id');

    for (const resp of dto.responses || []) {
      await this.responseModel.findByIdAndUpdate(
        resp.responseId,
        {
          answerText: resp.answerText,
          evidenceUrl: resp.evidenceUrl ?? null,
        },
        { new: true },
      );
    }

    await this.assessmentModel.findByIdAndUpdate(objectId, {
      status: 'SUBMITTED',
    });

    return this.findOneWithResponses(id);
  }

  async reviewAndScore(id: string, dto: ReviewAssessmentDto) {
    const objectId = this.ensureObjectId(id, 'assessment id');

    for (const resp of dto.responses || []) {
      await this.responseModel.findByIdAndUpdate(
        resp.responseId,
        {
          score: resp.score,
          internalComment: resp.internalComment,
        },
        { new: true },
      );
    }

    await this.assessmentModel.findByIdAndUpdate(objectId, {
      overallScore: dto.overallScore,
      riskRating: dto.finalRiskRating,
      status: 'COMPLETED',
    });

    return this.findOneWithResponses(id);
  }

  async update(id: string, dto: UpdateAssessmentDto) {
    const objectId = this.ensureObjectId(id, 'assessment id');

    const update: any = {};

    if (dto.vendorId) {
      update.vendorId = this.ensureObjectId(dto.vendorId, 'vendorId');
    }

    if (dto.engagementId) {
      update.engagementId = this.ensureObjectId(dto.engagementId, 'engagementId');
    }

    if (dto.scheduleId) {
      update.scheduleId = this.ensureObjectId(dto.scheduleId, 'scheduleId');
    }

    if (dto.status) {
      update.status = dto.status;
    }

    if (typeof dto.overallScore === 'number') {
      update.overallScore = dto.overallScore;
    }

    if (dto.finalRiskRating) {
      update.riskRating = dto.finalRiskRating;
    }

    if (Object.keys(update).length === 0) {
      throw new BadRequestException('No valid fields provided to update');
    }

    const updated = await this.assessmentModel
      .findByIdAndUpdate(objectId, { $set: update }, { new: true })
      .lean()
      .exec();

    if (!updated) {
      throw new NotFoundException('Assessment not found');
    }

    const responses = await this.responseModel
      .find({ assessmentId: updated._id })
      .lean()
      .exec();

    return { ...updated, responses };
  }

  async delete(id: string) {
    const objectId = this.ensureObjectId(id, 'assessment id');

    await this.responseModel.deleteMany({ assessmentId: objectId }).exec();

    const result = await this.assessmentModel.deleteOne({ _id: objectId }).exec();

    if (result.deletedCount === 0) {
      throw new NotFoundException('Assessment not found');
    }

    return { message: 'Assessment deleted successfully' };
  }

  async attachEvidence(responseId: string, filePath: string) {
    if (!Types.ObjectId.isValid(responseId)) {
      throw new BadRequestException('Invalid response id');
    }
    const updated = await this.responseModel
      .findByIdAndUpdate(
        responseId,
        { evidenceUrl: filePath },
        { new: true },
      )
      .lean();
    if (!updated) {
      throw new NotFoundException('Response not found');
    }
    return { evidenceUrl: updated.evidenceUrl };
  }
}
