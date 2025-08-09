import { create } from 'zustand';
import { login as apiLogin, logout as apiLogout, isAuthenticated as apiIsAuthenticated } from '../lib/auth';

interface AuthState {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => void;
}

const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: apiIsAuthenticated(),
  login: async (email, password) => {
    const success = apiLogin(email, password);
    if (success) {
      set({ isAuthenticated: true });
      return true;
    }
    return false;
  },
  logout: () => {
    apiLogout();
    set({ isAuthenticated: false });
  },
  checkAuth: () => {
    set({ isAuthenticated: apiIsAuthenticated() });
  },
}));

export default useAuthStore;
