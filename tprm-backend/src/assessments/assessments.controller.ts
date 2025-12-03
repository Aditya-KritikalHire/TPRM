import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Delete,
  Patch,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { AssessmentsService } from './assessments.service';
import { SubmitAnswersDto } from './dto/submit-answers.dto';
import { ReviewAssessmentDto } from './dto/review-assessment.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { join } from 'path';

@Controller('assessments')
export class AssessmentsController {
  constructor(private readonly assessmentsService: AssessmentsService) {}

  @Post()
  create(@Body() dto: CreateAssessmentDto) {
    return this.assessmentsService.create(dto);
  }

  @Get()
  findAll(
    @Query('vendorId') vendorId?: string,
    @Query('engagementId') engagementId?: string,
  ) {
    return this.assessmentsService.findAll({ vendorId, engagementId });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assessmentsService.findOneWithResponses(id);
  }

  @Post(':id/answers')
  submitAnswers(@Param('id') id: string, @Body() dto: SubmitAnswersDto) {
    return this.assessmentsService.submitAnswers(id, dto);
  }

  @Post(':id/review')
  review(@Param('id') id: string, @Body() dto: ReviewAssessmentDto) {
    return this.assessmentsService.reviewAndScore(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.assessmentsService.delete(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAssessmentDto) {
    return this.assessmentsService.update(id, dto);
  }

  @Post(':id/responses/:responseId/evidence')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          cb(null, join(process.cwd(), 'uploads'));
        },
        filename: (_req, file, cb) => {
          const safeName = file.originalname.replace(/\s+/g, '_');
          cb(null, `${Date.now()}-${safeName}`);
        },
      }),
    }),
  )
  uploadEvidence(
    @Param('responseId') responseId: string,
    @UploadedFile() file: any,
  ) {
    if (!file?.filename) {
      throw new Error('File upload failed');
    }
    const publicPath = `/uploads/${file.filename}`;
    return this.assessmentsService.attachEvidence(responseId, publicPath);
  }
}
