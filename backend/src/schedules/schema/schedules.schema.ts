import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types, Schema as MongooseSchema} from "mongoose";

export type ScheduleDocument = HydratedDocument<Schedule>

export enum ScheduleStatus{
    UPCOMING ='UPCOMING',
    ONGOING = 'ONGOING',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED'
}

@Schema({
    collection: 'schedules',
    timestamps: true,
    versionKey: false
})
export class Schedule{
    @Prop({
        type: MongooseSchema.Types.ObjectId,
        required: true,
        index: true,
        ref: 'Classes',
    })
    classId: Types.ObjectId;

    @Prop({
        type: MongooseSchema.Types.ObjectId,
        required: true,
        index: true,
        ref: 'User',
    })
    teacherId: Types.ObjectId;

    @Prop({
        type: String,
        required: true,
        trim: true,
    })
    title: string;

    @Prop({
        type: Date,
        required: true
    })
    startTime:Date;

    @Prop({
        type: Date,
        required: true
    })
    endTime:Date;

    @Prop({
        type: String,
        index: true,
    })
    meetingRoomId : string;

    @Prop({
        type: String,
        enum: ScheduleStatus,
        default: ScheduleStatus.UPCOMING,
    })
    status: ScheduleStatus
}

export const ScheduleSchema = SchemaFactory.createForClass(Schedule)