import { create } from 'zustand';
import type { User, UserRole } from '@types/index';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

// Simple persistence using localStorage
const loadAuthState = (): { user: User | null; isAuthenticated: boolean } => {
  try {
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        user: parsed.user || null,
        isAuthenticated: parsed.isAuthenticated || false,
      };
    }
  } catch (error) {
    console.error('Failed to load auth state:', error);
  }
  return { user: null, isAuthenticated: false };
};

const saveAuthState = (state: AuthState) => {
  try {
    localStorage.setItem('auth-storage', JSON.stringify({
      user: state.user,
      isAuthenticated: state.isAuthenticated,
    }));
  } catch (error) {
    console.error('Failed to save auth state:', error);
  }
};

export const useAuthStore = create<AuthState>((set) => {
  const initialState = loadAuthState();
  
  return {
    ...initialState,
    login: (user) => {
      const newState = { user, isAuthenticated: true };
      set(newState);
      saveAuthState(newState);
    },
    logout: () => {
      const newState = { user: null, isAuthenticated: false };
      set(newState);
      localStorage.removeItem('auth-storage');
    },
    updateUser: (updates) =>
      set((state) => {
        const newState = {
          ...state,
          user: state.user ? { ...state.user, ...updates } : null,
        };
        saveAuthState(newState);
        return newState;
      }),
  };
});

// Helper hook to check user role
export const useUserRole = () => {
  const user = useAuthStore((state) => state.user);
  return user?.role || null;
};

// Helper hook to check if user has specific role
export const useHasRole = (role: UserRole) => {
  const userRole = useUserRole();
  return userRole === role;
};
