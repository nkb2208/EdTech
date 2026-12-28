import { Module } from '@nestjs/common';
import { QuestionSetsService } from './question_sets.service';
import { QuestionSetsController } from './question_sets.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { QuestionSets, QuestionSetsSchema } from './schema/question_sets.schema';

@Module({
  imports : [
    MongooseModule.forFeature([{
      name: QuestionSets.name ,
      schema: QuestionSetsSchema
    }])
  ],
  controllers: [QuestionSetsController],
  providers: [QuestionSetsService],
})
export class QuestionSetsModule {}
