import type {
  ClassItem,
  CreateClassPayload,
  UpdateClassPayload,
} from '../types/classes.types';
import { api } from './axios';

export const classesApi = {
  getAll: async (): Promise<ClassItem[]> => {
    const { data } = await api.get<ClassItem[]>('/classes/all');
    return data;
  },

  create: async (payload: CreateClassPayload): Promise<ClassItem> => {
    const { data } = await api.post<ClassItem>('/classes/create', payload);
    return data;
  },

  update: async (
    name: string,
    payload: UpdateClassPayload,
  ): Promise<ClassItem> => {
    const { data } = await api.put<ClassItem>(
      `/classes/update/${encodeURIComponent(name)}`,
      payload,
    );
    return data;
  },

  remove: async (name: string): Promise<{ message: string }> => {
    const { data } = await api.delete<{ message: string }>(
      `/classes/delete/${encodeURIComponent(name)}`,
    );
    return data;
  },
};
