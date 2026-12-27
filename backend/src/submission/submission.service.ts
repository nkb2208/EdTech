import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateSubmissionDTO } from './dto/create-submission.dto';
import { UpdateSubmissionDTO } from './dto/update-submission.dto';
import { Submission, SubmissionDocument } from './schema/submission.schema';

@Injectable()
export class SubmissionService {
  constructor(
    @InjectModel(Submission.name)
    private readonly submissionModel: Model<SubmissionDocument>,
  ) {}

  private assertValidObjectId(id: string, fieldName = 'id'): void {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`${fieldName} không hợp lệ: ${id}`);
    }
  }

  async findAllSubmission(): Promise<SubmissionDocument[]> {
    return this.submissionModel.find().exec();
  }

  async findSubmissionByStudentId(
    studentId: string,
  ): Promise<SubmissionDocument[]> {
    this.assertValidObjectId(studentId, 'studentId');
    return this.submissionModel.find({ studentId }).exec();
  }

  async createSubmission(
    submission: CreateSubmissionDTO,
  ): Promise<SubmissionDocument> {
    return this.submissionModel.create(submission);
  }

  async updateSubmission(
    id: string,
    newSubmission: UpdateSubmissionDTO,
  ): Promise<SubmissionDocument> {
    this.assertValidObjectId(id);
    const updated = await this.submissionModel
      .findByIdAndUpdate(id, newSubmission, { new: true })
      .exec();

    if (!updated) {
      throw new NotFoundException(`Không tìm thấy bài nộp có id: ${id}`);
    }

    return updated;
  }

  async deleteSubmission(id: string): Promise<SubmissionDocument> {
    this.assertValidObjectId(id);
    const deletedSub = await this.submissionModel.findByIdAndDelete(id).exec();

    if (!deletedSub) {
      throw new NotFoundException(`Không tìm thấy bài nộp có id: ${id}`);
    }

    return deletedSub;
  }
}
