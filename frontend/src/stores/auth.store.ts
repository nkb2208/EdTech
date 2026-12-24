import { create } from 'zustand';
import { authApi } from '../api/auth.api';
import { TOKEN_KEY } from '../api/axios';
import type { AuthResponse, AuthUser } from '../types/auth.types';

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  setSession: (data: AuthResponse) => void;
  logout: () => void;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,

  setSession: (data) => {
    localStorage.setItem(TOKEN_KEY, data.accessToken);
    set({ user: data.user, isLoading: false });
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({ user: null });
  },

  initAuth: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      set({ user: null, isLoading: false });
      return;
    }

    try {
      const me = await authApi.getMe();
      set({ user: me, isLoading: false });
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      set({ user: null, isLoading: false });
    }
  },
}));