export type ClassStatus = 'ACTIVE' | 'INACTIVE';

export interface ClassItem {
  _id: string;
  name: string;
  subject: string;
  code: string;
  color: string;
  teacherId: string;
  studentIds: string[];
  capacity: number;
  status: ClassStatus;
}

export interface CreateClassPayload {
  name: string;
  subject: string;
  code: string;
  color?: string;
  teacherId: string;
  capacity: number;
}

export interface UpdateClassPayload {
  name?: string;
  subject?: string;
  code?: string;
  color?: string;
  capacity?: number;
}
