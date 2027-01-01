export type QuestionType = 'MCQ' | 'ESSAY';

export interface Question {
  _id?: string;
  content: string;
  type: QuestionType;
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export interface QuestionSetItem {
  _id: string;
  title: string;
  subject: string;
  teacherId: string;
  questions: Question[];
}
