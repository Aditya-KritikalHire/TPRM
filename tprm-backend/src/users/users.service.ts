import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async create(payload: {
    email: string;
    name: string;
    passwordHash: string;
    role: string;
  }): Promise<User> {
    const existing = await this.userModel.findOne({ email: payload.email });
    if (existing) {
      throw new ConflictException('Email already registered');
    }
    return this.userModel.create(payload);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).lean();
  }

  async findById(id: string): Promise<User> {
    const user = await this.userModel.findById(id).lean();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().select('-passwordHash').lean();
  }

  async delete(id: string): Promise<{ message: string }> {
    const deleted = await this.userModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new NotFoundException('User not found');
    }
    return { message: 'User deleted' };
  }
}
