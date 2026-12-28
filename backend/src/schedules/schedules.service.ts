import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateScheduleDto } from './dto/create-schedules.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';
import { Schedule, ScheduleDocument } from './schema/schedules.schema';

@Injectable()
export class SchedulesService {
  constructor(
    @InjectModel(Schedule.name)
    private readonly scheduleModel: Model<ScheduleDocument>,
  ) {}

  private assertValidObjectId(id: string): void {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`id không hợp lệ: ${id}`);
    }
  }

  private assertValidTimeRange(startTime: Date, endTime: Date): void {
    if (endTime.getTime() <= startTime.getTime()) {
      throw new BadRequestException('endTime phải lớn hơn startTime');
    }
  }

  async findAllSchedule(): Promise<ScheduleDocument[]> {
    return this.scheduleModel.find().exec();
  }

  async createSchedule(
    schedule: CreateScheduleDto,
  ): Promise<ScheduleDocument> {
    this.assertValidTimeRange(
      new Date(schedule.startTime),
      new Date(schedule.endTime),
    );
    return this.scheduleModel.create(schedule);
  }

  async updateSchedule(
    id: string,
    newSchedule: UpdateScheduleDto,
  ): Promise<ScheduleDocument> {
    this.assertValidObjectId(id);

    if (newSchedule.startTime !== undefined || newSchedule.endTime !== undefined) {
      const existing = await this.scheduleModel.findById(id).exec();
      if (!existing) {
        throw new NotFoundException(`Không tìm thấy lịch học có id: ${id}`);
      }

      const start = newSchedule.startTime
        ? new Date(newSchedule.startTime)
        : existing.startTime;
      const end = newSchedule.endTime
        ? new Date(newSchedule.endTime)
        : existing.endTime;

      this.assertValidTimeRange(start, end);
    }

    const updated = await this.scheduleModel
      .findByIdAndUpdate(id, newSchedule, { new: true })
      .exec();

    if (!updated) {
      throw new NotFoundException(`Không tìm thấy lịch học có id: ${id}`);
    }

    return updated;
  }

  async deleteSchedule(id: string): Promise<ScheduleDocument> {
    this.assertValidObjectId(id);
    const deletedSchedule = await this.scheduleModel
      .findByIdAndDelete(id)
      .exec();

    if (!deletedSchedule) {
      throw new NotFoundException(`Không tìm thấy lịch học có id: ${id}`);
    }

    return deletedSchedule;
  }
}
