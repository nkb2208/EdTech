import {Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;

export enum UserRole{
    TEACHER = 'TEACHER',
    STUDENT = 'STUDENT'
}

@Schema({
    timestamps: true,
    collection: 'users',
})
export class User{
    @Prop({required: true, trim: true})
    fullName: string;

    @Prop({required: true, unique: true, lowercase: true, trim: true})
    email: string;

    @Prop({required: true, trim: true, minLength: 8})
    password: string;

    @Prop({
        required: true,
        enum: UserRole,
        default: UserRole.STUDENT,
    })
    role: UserRole;

    @Prop({ trim: true })
    avatarUrl?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);