import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SchedulesService } from './schedules.service';
import { SchedulesController } from './schedules.controller';
import { Schedule, ScheduleSchema } from './schemas/schedule.schema';
import { AssessmentsModule } from '../assessments/assessments.module'; // dY`^ import
import { QuestionnairesModule } from '../questionnaires/questionnaires.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Schedule.name, schema: ScheduleSchema },
    ]),
    AssessmentsModule, // dY`^ so we can inject AssessmentsService
    QuestionnairesModule,
  ],
  controllers: [SchedulesController],
  providers: [SchedulesService],
  exports: [SchedulesService],
})
export class SchedulesModule {}
