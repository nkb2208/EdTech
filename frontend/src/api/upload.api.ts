import type { FileAttachment } from '../types/assignment.types';
import { api } from './axios';

export const uploadApi = {
  uploadFiles: async (files: File[]): Promise<FileAttachment[]> => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    const { data } = await api.post<FileAttachment[]>(
      '/uploads/files',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return data;
  },
};
