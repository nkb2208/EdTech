import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types, Schema as MongooseSchema } from "mongoose";
import { FileAttachment } from "../../assignment/schema/assignment.schema";

export type SubmissionDocument = HydratedDocument<Submission>

export enum SubmissionStatus{
    PENDING  = 'PENDING',
    AI_GRADE = 'AI_GRADE',
    APPROVE = 'APPROVE',
    AI_FAIL = 'AI_FAIL'
}


@Schema({ _id: false })
export class AiAnalysis {
  @Prop({ type: Number, min: 0 })
  suggestedScore?: number; 

  @Prop({ type: [String], default: [] })
  details: string[]; 

  @Prop({ type: Date })
  analyzedAt?: Date;
}

@Schema({
  collection: 'submissions',
  versionKey: false,
  timestamps: true,
})
export class Submission {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Assignment',
    required: true,
    index: true,
  })
  assignmentId: Types.ObjectId;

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
  studentId: Types.ObjectId;

  @Prop({ type: [FileAttachment], default: [] })
  attachments: FileAttachment[]; 

  @Prop({ type: Date, default: Date.now })
  submittedAt: Date;

  @Prop({ type: Boolean, default: false })
  isLate: boolean;

  @Prop({
    type: String,
    enum: SubmissionStatus,
    default: SubmissionStatus.PENDING,
    index: true,
  })
  status: SubmissionStatus;

  @Prop({ type: AiAnalysis })
  aiAnalysis?: AiAnalysis;

  @Prop({ type: Number, default: null, min: 0 })
  finalScore: number | null;

  @Prop({ type: String, trim: true, default: '' })
  teacherFeedback: string; 

  @Prop({ type: Date })
  approvedAt?: Date;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
  approvedBy?: Types.ObjectId;
}

export const SubmissionSchema = SchemaFactory.createForClass(Submission);

SubmissionSchema.index({ assignmentId: 1, studentId: 1 }, { unique: true });