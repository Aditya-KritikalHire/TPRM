import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Finding,
  FindingDocument,
} from './schemas/finding.schema';
import {
  ActionItem,
  ActionItemDocument,
} from './schemas/action-item.schema';

type CreateFindingDto = {
  assessmentId: string;
  title: string;
  description?: string;
  severity?: string;
};

type CreateActionItemDto = {
  findingId: string;
  title: string;
  description?: string;
  ownerUserId: string;
  dueDate?: string;
};

@Injectable()
export class FindingsService {
  constructor(
    @InjectModel(Finding.name)
    private readonly findingModel: Model<FindingDocument>,
    @InjectModel(ActionItem.name)
    private readonly actionItemModel: Model<ActionItemDocument>,
  ) {}

  async findAll() {
    return this.findingModel.find().lean();
  }

  async findAllActionItems() {
    return this.actionItemModel.find().lean();
  }

  async createFinding(payload: CreateFindingDto) {
    return this.findingModel.create({
      ...payload,
      status: 'OPEN',
    });
  }

  async createActionItem(payload: CreateActionItemDto) {
    return this.actionItemModel.create({
      ...payload,
      dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
      status: 'OPEN',
    });
  }

  async updateFindingStatus(id: string, status: string) {
    const allowed = ['OPEN', 'IN_PROGRESS', 'CLOSED'];
    if (!allowed.includes(status)) {
      throw new BadRequestException('Invalid status');
    }
    const updated = await this.findingModel
      .findByIdAndUpdate(id, { $set: { status } }, { new: true })
      .lean();
    if (!updated) {
      throw new NotFoundException('Finding not found');
    }
    return updated;
  }

  async updateActionItemStatus(id: string, status: string) {
    const allowed = ['OPEN', 'IN_PROGRESS', 'CLOSED'];
    if (!allowed.includes(status)) {
      throw new BadRequestException('Invalid status');
    }
    const updated = await this.actionItemModel
      .findByIdAndUpdate(id, { $set: { status } }, { new: true })
      .lean();
    if (!updated) {
      throw new NotFoundException('Action item not found');
    }
    return updated;
  }
}
