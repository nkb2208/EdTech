import { Module } from '@nestjs/common';
import { ClassesService } from './classes.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Classes, ClassesSchema } from './schema/classes.schema';
import { ClassesController } from './classes.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Classes.name,
      schema: ClassesSchema
    }])
  ],
  providers: [ClassesService],
  controllers: [ClassesController]
})
export class ClassesModule {}
