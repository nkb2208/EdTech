import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateQuestionDto } from './dto/create-question.dto';
import { CreateQuestionSetDto } from './dto/create-questionset.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { UpdateQuestionSetDto } from './dto/update-questionset.dto';
import { QuestionSetsService } from './question_sets.service';
import { Question, QuestionSetsDocument } from './schema/question_sets.schema';

@Controller('question-sets')
export class QuestionSetsController {
  constructor(private readonly questionSetsService: QuestionSetsService) {}


  @Get('all')
  async findAllQuestionSets(): Promise<QuestionSetsDocument[]> {
    return this.questionSetsService.findAllQuestionSets();
  }

  @Get('find/:title')
  async findQuestionSetsByTitle(
    @Param('title') title: string,
  ): Promise<QuestionSetsDocument | null> {
    return this.questionSetsService.findQuestionSetsByTitle(title);
  }

  @Post('create')
  async createQuestionSets(
    @Body() questionSets: CreateQuestionSetDto,
  ): Promise<QuestionSetsDocument> {
    return this.questionSetsService.createQuestionSets(questionSets);
  }

  @Put('update/:title')
  async updateQuestionSets(
    @Param('title') title: string,
    @Body() newQuestionSets: UpdateQuestionSetDto,
  ): Promise<QuestionSetsDocument> {
    return this.questionSetsService.updateQuestionSets(title, newQuestionSets);
  }

  @Delete('delete/:title')
  async deleteQuestionSets(@Param('title') title: string) {
    const deleted = await this.questionSetsService.deleteQuestionSets(title);
    return {
      message: `Đã xóa thành công bộ câu hỏi: ${deleted.title}`,
    };
  }


  @Get(':setId/questions')
  async findAllQuestions(@Param('setId') setId: string): Promise<Question[]> {
    return this.questionSetsService.findAllQuestions(setId);
  }

  @Get(':setId/questions/:questionId')
  async findQuestionById(
    @Param('setId') setId: string,
    @Param('questionId') questionId: string,
  ): Promise<Question> {
    return this.questionSetsService.findQuestionById(setId, questionId);
  }

  @Post(':setId/questions')
  async addQuestion(
    @Param('setId') setId: string,
    @Body() question: CreateQuestionDto,
  ): Promise<Question> {
    return this.questionSetsService.addQuestion(setId, question);
  }

  @Put(':setId/questions/:questionId')
  async updateQuestion(
    @Param('setId') setId: string,
    @Param('questionId') questionId: string,
    @Body() question: UpdateQuestionDto,
  ): Promise<Question> {
    return this.questionSetsService.updateQuestion(setId, questionId, question);
  }

  @Delete(':setId/questions/:questionId')
  async deleteQuestion(
    @Param('setId') setId: string,
    @Param('questionId') questionId: string,
  ) {
    return this.questionSetsService.deleteQuestion(setId, questionId);
  }
}
