import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsMongoId,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { FileAttachmentDto } from '../../assignment/dto/create-assignment.dto';
import { SubmissionStatus } from '../schema/submission.schema';
import { AiAnalysisDto } from './create-submission.dto';

export class UpdateSubmissionDTO {
  @IsOptional()
  @IsMongoId()
  assignmentId?: string;

  @IsOptional()
  @IsMongoId()
  classId?: string;

  @IsOptional()
  @IsMongoId()
  studentId?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FileAttachmentDto)
  attachments?: FileAttachmentDto[];

  @IsOptional()
  @IsDateString()
  submittedAt?: string;

  @IsOptional()
  @IsBoolean()
  isLate?: boolean;

  @IsOptional()
  @IsEnum(SubmissionStatus)
  status?: SubmissionStatus;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => AiAnalysisDto)
  aiAnalysis?: AiAnalysisDto;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  finalScore?: number | null;

  @IsOptional()
  @IsString()
  teacherFeedback?: string;

  @IsOptional()
  @IsDateString()
  approvedAt?: string;

  @IsOptional()
  @IsMongoId()
  approvedBy?: string;
}
