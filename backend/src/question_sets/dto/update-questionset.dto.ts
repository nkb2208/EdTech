import { PartialType } from '@nestjs/mapped-types';
import { CreateQuestionSetDto } from './create-questionset.dto';

export class UpdateQuestionSetDto extends PartialType(CreateQuestionSetDto) {}