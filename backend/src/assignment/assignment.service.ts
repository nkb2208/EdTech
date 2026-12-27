import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Assignment, AssignmentDocument } from './schema/assignment.schema';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';

function buildExactCaseInsensitiveRegex(value: string): RegExp {
  const escaped = value.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escaped}$`, 'i');
}

@Injectable()
export class AssignmentService {
    constructor(
        @InjectModel(Assignment.name)
        private assignmentModel: Model<AssignmentDocument>,
    ){}

    async findAllAssignment(): Promise<Assignment[]>{
        return this.assignmentModel.find().exec();
    }

    async findAssignmentByTitle(title: string): Promise<Assignment | null>{
        return this.assignmentModel.findOne({title: buildExactCaseInsensitiveRegex(title)}).exec();
    }

    async createAssignment(assignment: CreateAssignmentDto): Promise<AssignmentDocument>{
        return this.assignmentModel.create(assignment);
    }

    async updateAssignment(title: string,newAssignment: UpdateAssignmentDto): Promise<AssignmentDocument | null> {
        return this.assignmentModel.findOneAndUpdate({title: buildExactCaseInsensitiveRegex(title)}, newAssignment, {new: true}).exec();
    }
    
    async deleteAssignment(title:string): Promise<AssignmentDocument>{
        const deleteAssignment = await this.assignmentModel.findOneAndDelete({title: buildExactCaseInsensitiveRegex(title)}).exec();

        if(!deleteAssignment){
            throw new NotFoundException();
        }

        return deleteAssignment;
    }

}
