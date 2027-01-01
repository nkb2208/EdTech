export type AssignmentStatus = 'DRAFT' | 'PUBLISHED' | 'CLOSED';


export interface FileAttachment{
    name:string;
    url:string;
    mimeType:string;
    size:string;
}

export interface AnswerKey{
    text:string;
    file: FileAttachment[];
}

export interface Assignment{
    _id:string;
    title:string;
    description:string;
    classId:string;
    teacherId:string;
    dueDate: Date;
    score:number;
    questionFiles: FileAttachment[];
    answerKey: AnswerKey;
    status: AssignmentStatus;
}

export interface CreateAssignmentPayload{
    title:string;
    description?:string;
    classId:string;
    teacherId:string;
    dueDate: Date;
    score?:number;
    questionFiles?: FileAttachment[];
    answerKey?: AnswerKey;
    status?: AssignmentStatus;
}

export interface UpadteAssignmentPayload{
    title?:string;
    description?:string;
    classId?:string;
    teacherId?:string;
    dueDate?: Date;
    score?:number;
    questionFiles?: FileAttachment[];
    answerKey?: AnswerKey;
    status?: AssignmentStatus;
}