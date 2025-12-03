import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
  Res,
  NotFoundException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { ContractsService } from './contracts.service';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractDto } from './dto/update-contract.dto';
import { attachmentStorage } from './storage/contract-attachments.storage';

@Controller('contracts')
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) {}

  // POST /contracts/:id/attachments (multipart/form-data, field: file)
  @Post(':id/attachments')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: attachmentStorage,
      fileFilter: (_req, _file, cb) => cb(null, true), // accept all formats
    }),
  )
  uploadAttachment(
    @Param('id') id: string,
    @UploadedFile() file: any,
  ) {
    if (!file) {
      throw new NotFoundException('No file uploaded');
    }
    return this.contractsService.addAttachment(id, file);
  }

  // GET /contracts/files/:fileName - serve stored attachment
  @Get('files/:fileName')
  downloadAttachment(
    @Param('fileName') fileName: string,
    @Res() res: Response,
  ) {
    return this.contractsService.streamAttachment(fileName, res);
  }

  // POST /contracts
  @Post()
  create(@Body() dto: CreateContractDto) {
    return this.contractsService.create(dto);
  }

  // GET /contracts?vendorId=&engagementId=
  @Get()
  findAll(
    @Query('vendorId') vendorId?: string,
    @Query('engagementId') engagementId?: string,
  ) {
    return this.contractsService.findAll({ vendorId, engagementId });
  }

  // GET /contracts/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.contractsService.findOne(id);
  }

  // PATCH /contracts/:id
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateContractDto) {
    return this.contractsService.update(id, dto);
  }

  // DELETE /contracts/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.contractsService.delete(id);
  }
}
