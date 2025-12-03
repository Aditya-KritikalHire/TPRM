import { Module, Logger } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';

import { VendorsModule } from './vendors/vendors.module';
import { EngagementsModule } from './engagements/engagements.module';
import { SchedulesModule } from './schedules/schedules.module';
import { AssessmentsModule } from './assessments/assessments.module';
import { FindingsModule } from './findings/findings.module';
import { IssuesModule } from './issues/issues.module';
import { ContractsModule } from './contracts/contracts.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { QuestionnairesModule } from './questionnaires/questionnaires.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        // If .env has MONGO_URI use that, otherwise fall back to local
        const uri =
          configService.get<string>('MONGO_URI') ||
          'mongodb://127.0.0.1:27017/tprm-tprm'; // 👈 no username/password

        Logger.log(`Connecting to MongoDB: ${uri}`, 'Mongoose');

        return { uri };
      },
    }),
    ScheduleModule.forRoot(),
    VendorsModule,
    EngagementsModule,
    SchedulesModule,
    AssessmentsModule,
    FindingsModule,
    IssuesModule,
    ContractsModule,
    AuthModule,
    UsersModule,
    QuestionnairesModule,
  ],
})
export class AppModule {}
