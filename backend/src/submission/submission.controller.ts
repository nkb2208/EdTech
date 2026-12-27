import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateSubmissionDTO } from './dto/create-submission.dto';
import { UpdateSubmissionDTO } from './dto/update-submission.dto';
import { Submission } from './schema/submission.schema';
import { SubmissionService } from './submission.service';

@Controller('submission')
export class SubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Get('all')
  async findAllSubmission(): Promise<Submission[]> {
    return this.submissionService.findAllSubmission();
  }

  @Get('all/:studentId')
  async findSubmissionByStudentId(
    @Param('studentId') studentId: string,
  ): Promise<Submission[]> {
    return this.submissionService.findSubmissionByStudentId(studentId);
  }

  @Post('create')
  async createSubmission(
    @Body() submission: CreateSubmissionDTO,
  ): Promise<Submission> {
    return this.submissionService.createSubmission(submission);
  }

  @Put('update/:id')
  async updateSubmission(
    @Param('id') id: string,
    @Body() newSub: UpdateSubmissionDTO,
  ): Promise<Submission> {
    return this.submissionService.updateSubmission(id, newSub);
  }

  @Delete('delete/:id')
  async deleteSubmission(@Param('id') id: string) {
    const deleted = await this.submissionService.deleteSubmission(id);
    return {
      message: `Đã xóa bài nộp có id: ${deleted.id}`,
    };
  }
}
