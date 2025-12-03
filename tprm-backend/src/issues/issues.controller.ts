import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { IssuesService } from './issues.service';

@Controller()
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  @Get('issues')
  findAll(
    @Query('status') status?: string,
    @Query('vendorId') vendorId?: string,
    @Query('engagementId') engagementId?: string,
  ) {
    return this.issuesService.findAll({ status, vendorId, engagementId });
  }

  @Post('issues')
  create(@Body() body: any) {
    return this.issuesService.create(body);
  }

  @Patch('issues/:id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.issuesService.update(id, body);
  }

  @Patch('issues/:id/status')
  updateStatus(@Param('id') id: string, @Body() body: any) {
    return this.issuesService.updateStatus(id, body.status);
  }
}
