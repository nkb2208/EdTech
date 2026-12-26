import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { Classes } from './schema/classes.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class ClassesService {
    constructor(
        @InjectModel(Classes.name)
        private classModule: Model<Classes>
    ){}


    async findAllClasses(): Promise<Classes[]>{
        return this.classModule.find().exec();
    }

}
