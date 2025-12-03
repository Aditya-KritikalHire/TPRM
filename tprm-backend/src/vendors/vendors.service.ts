import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vendor, VendorDocument } from './schemas/vendor.schema';
import { CreateVendorDto } from './dto/create-vendor.dto';

@Injectable()
export class VendorsService {
  constructor(
    @InjectModel(Vendor.name) private vendorModel: Model<VendorDocument>,
  ) {}

  create(dto: CreateVendorDto) {
    return this.vendorModel.create(dto);
  }

  findAll() {
    return this.vendorModel.find().lean();
  }

  async findOne(id: string) {
    const v = await this.vendorModel.findById(id).lean();
    if (!v) throw new NotFoundException('Vendor not found');
    return v;
  }

  update(id: string, dto: Partial<CreateVendorDto>) {
    return this.vendorModel.findByIdAndUpdate(id, dto, { new: true });
  }
}
