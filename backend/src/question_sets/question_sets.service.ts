import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateQuestionDto } from './dto/create-question.dto';
import { CreateQuestionSetDto } from './dto/create-questionset.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { UpdateQuestionSetDto } from './dto/update-questionset.dto';
import {
  Question,
  QuestionSets,
  QuestionSetsDocument,
} from './schema/question_sets.schema';

function buildExactCaseInsensitiveRegex(value: string): RegExp {
  const escaped = value.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escaped}$`, 'i');
}

@Injectable()
export class QuestionSetsService {
  constructor(
    @InjectModel(QuestionSets.name)
    private readonly questionSetsModel: Model<QuestionSetsDocument>,
  ) {}

  private assertValidObjectId(id: string, fieldName = 'id'): void {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`${fieldName} không hợp lệ: ${id}`);
    }
  }


  async findAllQuestionSets(): Promise<QuestionSetsDocument[]> {
    return this.questionSetsModel.find().exec();
  }

  async findQuestionSetsByTitle(
    title: string,
  ): Promise<QuestionSetsDocument | null> {
    return this.questionSetsModel
      .findOne({ title: buildExactCaseInsensitiveRegex(title) })
      .exec();
  }

  async createQuestionSets(
    questionSet: CreateQuestionSetDto,
  ): Promise<QuestionSetsDocument> {
    return this.questionSetsModel.create(questionSet);
  }

  async updateQuestionSets(
    title: string,
    newQuestionSets: UpdateQuestionSetDto,
  ): Promise<QuestionSetsDocument> {
    const updated = await this.questionSetsModel
      .findOneAndUpdate(
        { title: buildExactCaseInsensitiveRegex(title) },
        newQuestionSets,
        { new: true },
      )
      .exec();

    if (!updated) {
      throw new NotFoundException(`Không tìm thấy bộ câu hỏi: ${title}`);
    }

    return updated;
  }

  async deleteQuestionSets(title: string): Promise<QuestionSetsDocument> {
    const deleted = await this.questionSetsModel
      .findOneAndDelete({ title: buildExactCaseInsensitiveRegex(title) })
      .exec();

    if (!deleted) {
      throw new NotFoundException(`Không tìm thấy bộ câu hỏi: ${title}`);
    }

    return deleted;
  }


  async findAllQuestions(setId: string): Promise<Question[]> {
    this.assertValidObjectId(setId, 'setId');
    const questionSet = await this.questionSetsModel.findById(setId).exec();

    if (!questionSet) {
      throw new NotFoundException(`Không tìm thấy bộ câu hỏi có id: ${setId}`);
    }

    return questionSet.questions;
  }

  async findQuestionById(setId: string, questionId: string): Promise<Question> {
    this.assertValidObjectId(setId, 'setId');
    this.assertValidObjectId(questionId, 'questionId');

    const questionSet = await this.questionSetsModel.findById(setId).exec();
    if (!questionSet) {
      throw new NotFoundException(`Không tìm thấy bộ câu hỏi có id: ${setId}`);
    }

    const question = questionSet.questions.find(
      (q) => q._id?.toString() === questionId,
    );
    if (!question) {
      throw new NotFoundException(
        `Không tìm thấy câu hỏi có id: ${questionId}`,
      );
    }

    return question;
  }

  async addQuestion(
    setId: string,
    questionDto: CreateQuestionDto,
  ): Promise<Question> {
    this.assertValidObjectId(setId, 'setId');

    const updatedSet = await this.questionSetsModel
      .findByIdAndUpdate(
        setId,
        { $push: { questions: questionDto } },
        { new: true, runValidators: true },
      )
      .exec();

    if (!updatedSet) {
      throw new NotFoundException(`Không tìm thấy bộ câu hỏi có id: ${setId}`);
    }

    return updatedSet.questions[updatedSet.questions.length - 1];
  }

  async updateQuestion(
    setId: string,
    questionId: string,
    questionDto: UpdateQuestionDto,
  ): Promise<Question> {
    this.assertValidObjectId(setId, 'setId');
    this.assertValidObjectId(questionId, 'questionId');

    const setFields: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(questionDto)) {
      if (value !== undefined) {
        setFields[`questions.$.${key}`] = value;
      }
    }

    if (Object.keys(setFields).length === 0) {
      return this.findQuestionById(setId, questionId);
    }

    const updatedSet = await this.questionSetsModel
      .findOneAndUpdate(
        { _id: setId, 'questions._id': questionId },
        { $set: setFields },
        { new: true, runValidators: true },
      )
      .exec();

    if (!updatedSet) {
      throw new NotFoundException(
        `Không tìm thấy bộ câu hỏi (${setId}) hoặc câu hỏi (${questionId})`,
      );
    }

    const updatedQuestion = updatedSet.questions.find(
      (q) => q._id?.toString() === questionId,
    );
    if (!updatedQuestion) {
      throw new NotFoundException(
        `Không tìm thấy câu hỏi có id: ${questionId}`,
      );
    }

    return updatedQuestion;
  }

  async deleteQuestion(
    setId: string,
    questionId: string,
  ): Promise<{ message: string }> {
    this.assertValidObjectId(setId, 'setId');
    this.assertValidObjectId(questionId, 'questionId');

    const updatedSet = await this.questionSetsModel
      .findOneAndUpdate(
        { _id: setId, 'questions._id': questionId },
        { $pull: { questions: { _id: questionId } } },
        { new: true },
      )
      .exec();

    if (!updatedSet) {
      throw new NotFoundException(
        `Không tìm thấy bộ câu hỏi (${setId}) hoặc câu hỏi (${questionId})`,
      );
    }

    return {
      message: `Đã xóa thành công câu hỏi có id: ${questionId}`,
    };
  }
}
