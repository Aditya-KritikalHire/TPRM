export class CreateScheduleDto {
  vendorId: string;
  engagementId: string;
  questionnaireTemplateId: string;
  frequency?: 'ANNUAL' | 'QUARTERLY' | 'MONTHLY' | 'AD_HOC';
  startDate: string; // ISO string or 'YYYY-MM-DD'
  ownerUserId: string;
  scheduleType?: 'VENDOR' | 'INTERNAL';
}
