import type { UserWithRole } from "better-auth/plugins";
import { create } from "zustand";

export type IAuth = UserWithRole & {
  permissions: string[];
};

interface AuthState {
  user: IAuth | null;
  setUser: (user: IAuth) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));
