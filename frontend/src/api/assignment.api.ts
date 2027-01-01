import type {
  Assignment,
  CreateAssignmentPayload,
  UpdateAssignmentPayload,
} from '../types/assignment.types';
import { api } from './axios';

export const assignmentApi = {
  getAll: async (): Promise<Assignment[]> => {
    const { data } = await api.get<Assignment[]>('/assignment/all');
    return data;
  },

  create: async (payload: CreateAssignmentPayload): Promise<Assignment> => {
    const { data } = await api.post<Assignment>('/assignment/create', payload);
    return data;
  },

  update: async(title:string, payload: UpdateAssignmentPayload): Promise<Assignment>=>{
    const {data} = await api.put<Assignment>(
      `/assignment/update/${encodeURIComponent(title)}`,
      payload,
    );
    return data;
  },

  remove: async (title: string): Promise<{message: string}> => {
    const {data} = await api.delete<{message: string}>(
      `/assignment/delete/${encodeURIComponent(title)}`,
    );
    return data;
  },
};
