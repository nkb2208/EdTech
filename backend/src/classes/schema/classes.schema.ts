import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {Schema as MongooseSchema, HydratedDocument, Types } from "mongoose";


export type ClassesDocument = HydratedDocument<Classes>;

export enum ClassStatus{
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE'
}

@Schema({
    collection : 'classes',
    versionKey: false,
    timestamps: true,
})
export class Classes{
    @Prop({
        type: String,
        required: true,
        trim: true,
    })
    name: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
    })
    subject: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
        unique: true,
        uppercase: true
    })
    code: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
        default: '#3b82f6'
    })
    color: string;

    @Prop({
        type: MongooseSchema.Types.ObjectId,
        required: true,
        index: true,
        ref: 'User',
    })
    teacherId: Types.ObjectId;

    @Prop({
        type: [{type: MongooseSchema.Types.ObjectId, ref: 'User'}],
        default: [],
        index: true,
    })
    studentIds: Types.ObjectId[];

    @Prop({
        type: Number,
        required:true,
        min:1
    })
    capacity: number;

    @Prop({
        type: String,
        enum: ClassStatus,
        default: ClassStatus.ACTIVE,
    })
    status: ClassStatus;

}

export const ClassesSchema = SchemaFactory.createForClass(Classes);