import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types, Schema as MongooseSchema } from "mongoose";

export type QuestionSetsDocument = HydratedDocument<QuestionSets>

export enum QuestionType{
    MCQ = 'MCQ',
    ESSAY = 'ESSAY'
}

@Schema({
    versionKey: false,
})
export class Question{
    _id?: Types.ObjectId;
    
    @Prop({ type: String, required: true, trim: true })
    content: string; 

    @Prop({
        type: String,
        enum: QuestionType,
        default: QuestionType.MCQ,
    })
    type: QuestionType;

    @Prop({ type: [String], default: [] })
    options: string[]; 

    @Prop({ type: String, required: true, trim: true })
    correctAnswer: string; 

    @Prop({ type: String, trim: true, default: '' })
    explanation: string; 

    @Prop({ type: Number, default: 1, min: 0 })
    points: number;
}

export const QuestionSchema = SchemaFactory.createForClass(Question);

@Schema({
    collection: 'question_sets',
    timestamps: true,
    versionKey: false,
})
export class QuestionSets{
    @Prop({ type: String, required: true, trim: true })
    title: string;

    @Prop({ type: String, required: true, trim: true, index: true })
    subject: string; 

    @Prop({
        type: MongooseSchema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    })
    teacherId: Types.ObjectId;

    @Prop({ type: [QuestionSchema], default: [] })
    questions: Question[];
}

export const QuestionSetsSchema = SchemaFactory.createForClass(QuestionSets);