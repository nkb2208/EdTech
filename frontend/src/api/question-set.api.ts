import type { QuestionSetItem } from '../types/question-set.types';
import { api } from './axios';

export const questionSetsApi = {
  getAll: async (): Promise<QuestionSetItem[]> => {
    const { data } = await api.get<QuestionSetItem[]>('/question-sets/all');
    return data;
  },
};
