import { Body, Controller, Get, Post, Patch, Param } from '@nestjs/common';
import { FindingsService } from './findings.service';

@Controller()
export class FindingsController {
  constructor(private readonly findingsService: FindingsService) {}

  @Get('findings')
  async getFindings() {
    return this.findingsService.findAll();
  }

  @Get('action-items')
  async getActionItems() {
    return this.findingsService.findAllActionItems();
  }

  @Post('findings')
  async createFinding(@Body() body: any) {
    return this.findingsService.createFinding(body);
  }

  @Post('action-items')
  async createActionItem(@Body() body: any) {
    return this.findingsService.createActionItem(body);
  }

  @Patch('findings/:id/status')
  async updateFindingStatus(@Param('id') id: string, @Body() body: any) {
    return this.findingsService.updateFindingStatus(id, body.status);
  }

  @Patch('action-items/:id/status')
  async updateActionItemStatus(@Param('id') id: string, @Body() body: any) {
    return this.findingsService.updateActionItemStatus(id, body.status);
  }
}
