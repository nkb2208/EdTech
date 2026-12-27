import { Controller, Param, Body } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { Get, Post, Put, Delete } from '@nestjs/common';
import { Assignment } from './schema/assignment.schema';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';

@Controller('assignment')
export class AssignmentController {
    constructor(
        private assignmentService: AssignmentService
    ){}

    @Get('all')
    async findAllAssignment(){
        return this.assignmentService.findAllAssignment();
    }

    @Get('all/:title')
    async findAssignmentByName(@Param('title') title:string): Promise<Assignment | null >{
        return this.assignmentService.findAssignmentByTitle(title);
    }

    @Post('create')
    async createAssignment(@Body() assignment: CreateAssignmentDto): Promise<Assignment>{
        return this.assignmentService.createAssignment(assignment);
    }

    @Put('update/:title')
    async updateAssignment(
        @Param('title') title: string,
        @Body() newClasses: UpdateAssignmentDto,
    ): Promise<Assignment| null> {
        return this.assignmentService.updateAssignment(title, newClasses);
    }

    @Delete('delete/:title')
    async deleteAssignment(@Param('title') title: string) {
        const deleted = await this.assignmentService.deleteAssignment(title);
        return {
            message: `Đã xóa lớp có tên: ${deleted.title}`,
        };
    }
}
