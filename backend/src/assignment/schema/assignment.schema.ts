import { Schema , Prop, SchemaFactory} from "@nestjs/mongoose";
import { HydratedDocument, Schema as MongooseSchema, Types } from "mongoose";

export type AssignmentDocument = HydratedDocument<Assignment>

export enum AssignmentStatus{
    DRAFT = 'DRAFT',
    PUBLISHED = 'PUBLISHED',
    CLOSED = 'CLOSED'
}

@Schema({ _id: false })
export class FileAttachment {
  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: String, required: true })
  url: string;

  @Prop({ type: String, required: true })
  mimeType: string;

  @Prop({ type: Number })
  size?: number;
}

@Schema({ _id: false })
export class AnswerKey {
  @Prop({ type: String, trim: true })
  text?: string;

  @Prop({ type: [FileAttachment], default: [] })
  files: FileAttachment[]; 
}

@Schema({
  collection: 'assignments',
  versionKey: false,
  timestamps: true,
})
export class Assignment {
  @Prop({ type: String, required: true, trim: true })
  title: string;

  @Prop({ type: String, trim: true, default: '' })
  description: string;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Classes',
    required: true,
    index: true,
  })
  classId: Types.ObjectId;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  })
  teacherId: Types.ObjectId;

  @Prop({ type: Date, required: true })
  dueDate: Date;

  @Prop({ type: Number, default: 10, min: 1 })
  score: number;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'QuestionSets',
    index: true,
  })
  questionSetId?: Types.ObjectId;

  @Prop({ type: [FileAttachment], default: [] })
  questionFiles: FileAttachment[];

  @Prop({ type: AnswerKey, select: false })
  answerKey?: AnswerKey;

  @Prop({
    type: String,
    enum: AssignmentStatus,
    default: AssignmentStatus.PUBLISHED,
  })
  status: AssignmentStatus;
}

export const AssignmentSchema = SchemaFactory.createForClass(Assignment);