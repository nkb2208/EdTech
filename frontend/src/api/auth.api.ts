import type {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from '../types/auth.types';
import { api } from './axios';

export const authApi = {
  login: async (payload: LoginPayload) => {
    const { data } = await api.post<AuthResponse>('/auth/login', payload);
    return data;
  },
  register: async (payload: RegisterPayload) => {
    const { data } = await api.post<AuthResponse>('/auth/register', payload);
    return data;
  },
  getMe: async () => {
    const { data } = await api.get<AuthUser>('/auth/me');
    return data;
  },
};