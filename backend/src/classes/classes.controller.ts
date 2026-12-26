import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ClassesService } from './classes.service';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import { Classes } from './schema/classes.schema';

@Controller('classes')
export class ClassesController {
  constructor(private readonly classService: ClassesService) {}

  @Get('all')
  async findAllClasses(): Promise<Classes[]> {
    return this.classService.findAllClasses();
  }

  @Get('find/:name')
  async findClassesByName(
    @Param('name') name: string,
  ): Promise<Classes | null> {
    return this.classService.findClassesByName(name);
  }

  @Post('create')
  async createClasses(@Body() classes: CreateClassDto): Promise<Classes> {
    return this.classService.createClasses(classes);
  }

  @Put('update/:name')
  async updateClasses(
    @Param('name') name: string,
    @Body() newClasses: UpdateClassDto,
  ): Promise<Classes | null> {
    return this.classService.updateClasses(name, newClasses);
  }

  @Delete('delete/:name')
  async deleteClasses(@Param('name') name: string) {
    const deleted = await this.classService.deleteClasses(name);
    return {
      message: `Đã xóa lớp có tên: ${deleted.name}`,
    };
  }
}
