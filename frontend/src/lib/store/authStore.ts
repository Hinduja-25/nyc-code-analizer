import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  token?: string;
  role?: string;
  subStatus?: string;
}

interface AuthState {
  user: (User & { token: string }) | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user, token) => set({ 
        user: { ...user, token }, 
        isAuthenticated: true 
      }),
      setUser: (user) => set({ 
        user: user as any, 
        isAuthenticated: !!user 
      }),
      logout: () => set({ 
        user: null, 
        isAuthenticated: false 
      }),
    }),
    {
      name: 'brickly-auth',
    }
  )
);
