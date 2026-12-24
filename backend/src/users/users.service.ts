import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, UserRole } from './schema/users.schema';

export type CreateUserInput = {
  fullName: string;
  email: string;
  password: string;
  role?: UserRole;
  avatarUrl?: string;
};

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel
      .findOne({ email: email.trim().toLowerCase() })
      .exec();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).select('-password').exec();
  }

  async create(input: CreateUserInput): Promise<UserDocument> {
    const createdUser = new this.userModel({
      ...input,
      email: input.email.trim().toLowerCase(),
    });
    return createdUser.save();
  }
}
