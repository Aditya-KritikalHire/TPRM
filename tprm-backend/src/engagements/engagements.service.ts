import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Engagement, EngagementDocument } from './schemas/engagement.schema';
import { CreateEngagementDto } from './dto/create-engagement.dto';
import { UpdateEngagementDto } from './dto/update-engagement.dto';

@Injectable()
export class EngagementsService {
  constructor(
    @InjectModel(Engagement.name)
    private engagementModel: Model<EngagementDocument>,
  ) {}

  async create(dto: CreateEngagementDto) {
    if (!dto.vendorId || !Types.ObjectId.isValid(dto.vendorId)) {
      throw new BadRequestException('Invalid vendorId');
    }

    const payload = {
      ...dto,
      vendorId: new Types.ObjectId(dto.vendorId),
      inherentRiskLevel: dto.inherentRiskLevel || 'LOW',
      inherentRiskScore: dto.inherentRiskScore ?? 0,
    };
    return this.engagementModel.create(payload);
  }

  findAll() {
    return this.engagementModel.find().lean();
  }

  async findOne(id: string) {
    const doc = await this.engagementModel.findById(id).lean();
    if (!doc) throw new NotFoundException('Engagement not found');
    return doc;
  }

  async update(id: string, dto: UpdateEngagementDto) {
    const updated = await this.engagementModel
      .findByIdAndUpdate(id, dto, { new: true })
      .lean();
    if (!updated) throw new NotFoundException('Engagement not found');
    return updated;
  }
}
