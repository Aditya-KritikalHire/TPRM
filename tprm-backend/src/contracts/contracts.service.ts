import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { existsSync } from 'fs';
import * as path from 'path';
import type { Response } from 'express';
import { Contract, ContractDocument } from './schemas/contract.schema';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractDto } from './dto/update-contract.dto';

@Injectable()
export class ContractsService {
  constructor(
    @InjectModel(Contract.name)
    private readonly contractModel: Model<ContractDocument>,
  ) {}

  private async applyExpiryStatus(
    contracts: any[],
  ): Promise<any[]> {
    const now = new Date();
    const updates: Promise<any>[] = [];

    const normalized = contracts.map((c) => {
      if (
        c.expiryDate &&
        new Date(c.expiryDate) < now &&
        c.status !== 'EXPIRED' &&
        c.status !== 'TERMINATED'
      ) {
        updates.push(
          this.contractModel
            .findByIdAndUpdate(
              c._id,
              { $set: { status: 'EXPIRED' } },
              { new: true },
            )
            .lean()
            .exec(),
        );
        return { ...c, status: 'EXPIRED' };
      }
      return c;
    });

    if (updates.length) {
      await Promise.allSettled(updates);
    }
    return normalized;
  }

  // Create new contract
  async create(dto: CreateContractDto) {
    if (!Types.ObjectId.isValid(dto.vendorId)) {
      throw new BadRequestException('Invalid vendorId');
    }
    if (!Types.ObjectId.isValid(dto.engagementId)) {
      throw new BadRequestException('Invalid engagementId');
    }

    const contract = await this.contractModel.create({
      name: dto.name,
      contractType: dto.contractType ?? 'OTHER',
      vendorId: new Types.ObjectId(dto.vendorId),
      engagementId: new Types.ObjectId(dto.engagementId),
      status: dto.status ?? 'DRAFT',
      agreementSummary: dto.agreementSummary ?? null,
      expiryDate: dto.expiryDate ? new Date(dto.expiryDate) : null,
      contractUrl: dto.contractUrl ?? null,
      attachmentUrls:
        dto.attachmentUrls?.filter(
          (a) => typeof a === 'string' && a.trim(),
        ) || [],
    });

    return contract.toObject();
  }

  // List contracts (optionally filter by vendor or engagement)
  async findAll(params: { vendorId?: string; engagementId?: string }) {
    const filter: any = {};

    if (params.vendorId) {
      if (!Types.ObjectId.isValid(params.vendorId)) {
        throw new BadRequestException('Invalid vendorId');
      }
      filter.vendorId = new Types.ObjectId(params.vendorId);
    }

    if (params.engagementId) {
      if (!Types.ObjectId.isValid(params.engagementId)) {
        throw new BadRequestException('Invalid engagementId');
      }
      filter.engagementId = new Types.ObjectId(params.engagementId);
    }

    const results = await this.contractModel.find(filter).lean().exec();
    return this.applyExpiryStatus(results);
  }

  // Get one by id
  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid contract id');
    }

    const contract = await this.contractModel.findById(id).lean().exec();
    if (!contract) {
      throw new NotFoundException('Contract not found');
    }
    const [normalized] = await this.applyExpiryStatus([contract]);
    return normalized;
  }

  // Update contract
  async update(id: string, dto: UpdateContractDto) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid contract id');
    }

    const update: any = {};

    if (dto.name) update.name = dto.name;
    if (dto.contractType) update.contractType = dto.contractType;
    if (dto.status) update.status = dto.status;
    if (dto.agreementSummary !== undefined)
      update.agreementSummary = dto.agreementSummary;
    if (dto.expiryDate) update.expiryDate = new Date(dto.expiryDate);
    if (dto.contractUrl !== undefined) update.contractUrl = dto.contractUrl;
    if (dto.attachmentUrls) update.attachmentUrls = dto.attachmentUrls;

    if (dto.vendorId) {
      if (!Types.ObjectId.isValid(dto.vendorId)) {
        throw new BadRequestException('Invalid vendorId');
      }
      update.vendorId = new Types.ObjectId(dto.vendorId);
    }

    if (dto.engagementId) {
      if (!Types.ObjectId.isValid(dto.engagementId)) {
        throw new BadRequestException('Invalid engagementId');
      }
      update.engagementId = new Types.ObjectId(dto.engagementId);
    }

    if (Object.keys(update).length === 0) {
      throw new BadRequestException('No valid fields provided to update');
    }

    if (dto.attachmentUrls !== undefined) {
      update.attachmentUrls = dto.attachmentUrls.filter(
        (a) => typeof a === 'string' && a.trim(),
      );
    }
    if (dto.contractUrl !== undefined) {
      update.contractUrl = dto.contractUrl;
    }

    const updated = await this.contractModel
      .findByIdAndUpdate(id, { $set: update }, { new: true })
      .lean()
      .exec();

    return updated;
  }

  // Attach a file to a contract (accept any format)
  async addAttachment(id: string, file: any) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid contract id');
    }
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const publicPath = `/contracts/files/${file.filename}`;

    const updated = await this.contractModel
      .findByIdAndUpdate(
        id,
        { $push: { attachmentUrls: publicPath } },
        { new: true },
      )
      .lean()
      .exec();

    if (!updated) {
      throw new NotFoundException('Contract not found');
    }

    return updated;
  }

  // Stream an attachment back to the client
  streamAttachment(fileName: string, res: Response) {
    const filePath = path.join(process.cwd(), 'uploads', 'contracts', fileName);
    if (!existsSync(filePath)) {
      throw new NotFoundException('File not found');
    }
    return res.sendFile(filePath);
  }

  // Delete contract
  async delete(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid contract id');
    }

    const result = await this.contractModel
      .deleteOne({ _id: new Types.ObjectId(id) })
      .exec();

    if (result.deletedCount === 0) {
      throw new NotFoundException('Contract not found');
    }

    return { message: 'Contract deleted successfully' };
  }
}
