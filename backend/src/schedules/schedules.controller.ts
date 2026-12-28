import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateScheduleDto } from './dto/create-schedules.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';
import { Schedule, ScheduleDocument } from './schema/schedules.schema';
import { SchedulesService } from './schedules.service';

@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Get('all')
  async findAllSchedule(): Promise<ScheduleDocument[]> {
    return this.schedulesService.findAllSchedule();
  }

  @Post('create')
  async createSchedule(
    @Body() schedule: CreateScheduleDto,
  ): Promise<Schedule> {
    return this.schedulesService.createSchedule(schedule);
  }

  @Put('update/:id')
  async updateSchedule(
    @Param('id') id: string,
    @Body() newSchedule: UpdateScheduleDto,
  ): Promise<ScheduleDocument> {
    return this.schedulesService.updateSchedule(id, newSchedule);
  }

  @Delete('delete/:id')
  async deleteSchedule(@Param('id') id: string) {
    const deletedSchedule = await this.schedulesService.deleteSchedule(id);
    return {
      message: `Đã xóa lịch học có tiêu đề: ${deletedSchedule.title}`,
    };
  }
}
