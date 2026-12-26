import { Controller, Get } from '@nestjs/common';
import { ClassesService } from './classes.service';

@Controller('classes')
export class ClassesController {
    constructor(
        private classService: ClassesService
    ){}

    @Get('all')
    async findAllClasses(){
        return this.classService.findAllClasses();
    }
}
