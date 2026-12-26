import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import { Classes, ClassesDocument } from './schema/classes.schema';

function buildExactCaseInsensitiveRegex(value: string): RegExp {
  const escaped = value.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escaped}$`, 'i');
}

@Injectable()
export class ClassesService {
  constructor(
    @InjectModel(Classes.name)
    private readonly classModel: Model<ClassesDocument>,
  ) {}

  async findAllClasses(): Promise<ClassesDocument[]> {
    return this.classModel.find().exec();
  }

  async findClassesByName(name: string): Promise<ClassesDocument | null> {
    return this.classModel
      .findOne({ name: buildExactCaseInsensitiveRegex(name) })
      .exec();
  }

  async createClasses(classes: CreateClassDto): Promise<ClassesDocument> {
    return this.classModel.create(classes);
  }

  async updateClasses(
    name: string,
    newClasses: UpdateClassDto,
  ): Promise<ClassesDocument | null> {
    return this.classModel
      .findOneAndUpdate(
        { name: buildExactCaseInsensitiveRegex(name) },
        newClasses,
        { new: true },
      )
      .exec();
  }

  async deleteClasses(name: string): Promise<ClassesDocument> {
    const deletedClass = await this.classModel
      .findOneAndDelete({ name: buildExactCaseInsensitiveRegex(name) })
      .exec();

    if (!deletedClass) {
      throw new NotFoundException(`Không tìm thấy lớp có tên: ${name}`);
    }

    return deletedClass;
  }
}
