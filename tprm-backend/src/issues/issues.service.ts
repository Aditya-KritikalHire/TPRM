import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Issue, IssueDocument } from './schemas/issue.schema';

type CreateIssueDto = {
  title: string;
  description?: string;
  severity?: string;
  vendorId?: string;
  engagementId?: string;
  assessmentId?: string;
  owner?: string;
  category?: string;
  dueDate?: string;
};

type UpdateIssueDto = Partial<CreateIssueDto> & {
  status?: string;
};

@Injectable()
export class IssuesService {
  constructor(
    @InjectModel(Issue.name) private readonly issueModel: Model<IssueDocument>,
  ) {}

  async findAll(filters: { status?: string; vendorId?: string; engagementId?: string }) {
    const query: Record<string, any> = {};
    if (filters.status) {
      query.status = filters.status;
    }
    if (filters.vendorId) {
      query.vendorId = filters.vendorId;
    }
    if (filters.engagementId) {
      query.engagementId = filters.engagementId;
    }
    return this.issueModel.find(query).sort({ updatedAt: -1 }).lean();
  }

  async create(payload: CreateIssueDto) {
    return this.issueModel.create({
      ...payload,
      dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
      status: 'OPEN',
      severity: payload.severity || 'MEDIUM',
    });
  }

  async update(id: string, payload: UpdateIssueDto) {
    if (payload.status && !['OPEN', 'IN_PROGRESS', 'CLOSED'].includes(payload.status)) {
      throw new BadRequestException('Invalid status');
    }
    const update: Record<string, any> = { ...payload };
    if (payload.dueDate !== undefined) {
      update.dueDate = payload.dueDate ? new Date(payload.dueDate) : null;
    }
    const updated = await this.issueModel
      .findByIdAndUpdate(id, update, { new: true })
      .lean();
    if (!updated) {
      throw new NotFoundException('Issue not found');
    }
    return updated;
  }

  async updateStatus(id: string, status: string) {
    return this.update(id, { status });
  }
}
