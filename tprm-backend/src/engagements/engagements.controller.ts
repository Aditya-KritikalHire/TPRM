import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { EngagementsService } from './engagements.service';
import { CreateEngagementDto } from './dto/create-engagement.dto';
import { UpdateEngagementDto } from './dto/update-engagement.dto';

@Controller('engagements')
export class EngagementsController {
  constructor(private readonly engagementsService: EngagementsService) {}

  @Post()
  create(@Body() dto: CreateEngagementDto) {
    return this.engagementsService.create(dto);
  }

  @Get()
  findAll() {
    return this.engagementsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.engagementsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEngagementDto) {
    return this.engagementsService.update(id, dto);
  }
}
