export type AssignmentStatus = 'DRAFT' | 'PUBLISHED' | 'CLOSED';

export interface FileAttachment {
  name: string;
  url: string;
  mimeType: string;
  size?: number;
}

export interface AnswerKey {
  text?: string;
  files?: FileAttachment[];
}

export interface Assignment {
  _id: string;
  title: string;
  description: string;
  classId: string;
  teacherId: string;
  dueDate: string;
  score: number;
  questionSetId?: string;
  questionFiles: FileAttachment[];
  answerKey?: AnswerKey;
  status: AssignmentStatus;
}

export interface CreateAssignmentPayload {
  title: string;
  description?: string;
  classId: string;
  teacherId: string;
  dueDate: string;
  score?: number;
  questionSetId?: string;
  questionFiles?: FileAttachment[];
  answerKey?: AnswerKey;
  status?: AssignmentStatus;
}

export interface UpdateAssignmentPayload {
  title?: string;
  description?: string;
  classId?: string;
  teacherId?: string;
  dueDate?: string;
  score?: number;
  questionSetId?: string;
  questionFiles?: FileAttachment[];
  answerKey?: AnswerKey;
  status?: AssignmentStatus;
}
