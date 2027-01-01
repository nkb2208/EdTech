import type{
    Assignment,
    CreateAssignmentPayload,
    UpadteAssignmentPayload
} from '../types/assignment.types';

import { api } from './axios';

export const assignmentApi = {
    getAll: async (): Promise<Assignment[]> => {
        const {data} = await api.get<Assignment[]>('/assignment/all');
        return data;
    },
};