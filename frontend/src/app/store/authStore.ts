import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserInfo {
  id: number;
  username: string;
  nickname: string;
  avatar?: string;
  permissions: string[];
}

interface AuthState {
  token: string | null;
  userInfo: UserInfo | null;
  isLoggedIn: boolean;
  login: (token: string, user: UserInfo) => void;
  logout: () => void;
  hasPermission: (code: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      userInfo: null,
      isLoggedIn: false,
      login: (token, user) =>
        set({ token, userInfo: user, isLoggedIn: true }),
      logout: () =>
        set({ token: null, userInfo: null, isLoggedIn: false }),
      hasPermission: (code) => {
        const { userInfo } = get();
        if (!userInfo) return false;
        return userInfo.permissions.includes(code) || userInfo.permissions.includes('*');
      },
    }),
    { name: 'ruyi-auth' },
  ),
);
