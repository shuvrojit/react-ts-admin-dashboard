import { describe, it, expect, beforeEach, vi } from 'vitest';
import useAuthStore from './authStore';
import Cookies from 'js-cookie';

// Mock js-cookie
vi.mock('js-cookie', () => {
  let store: Record<string, string> = {};
  return {
    default: {
      get: (key: string) => store[key],
      set: (key: string, value: string) => {
        store[key] = value;
      },
      remove: (key: string) => {
        delete store[key];
      },
      __clearAllMocks: () => {
        store = {};
      }
    }
  };
});

describe('useAuthStore', () => {
  beforeEach(() => {
    // Reset cookies and store state before each test
    (Cookies as any).__clearAllMocks();
    useAuthStore.setState({ isAuthenticated: false });
  });

  it('should initially be not authenticated', () => {
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
  });

  it('should log in a user with correct credentials', async () => {
    const success = await useAuthStore.getState().login('admin@example.com', 'password');
    expect(success).toBe(true);
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(Cookies.get('auth_token')).toBe('fake-jwt-token');
  });

  it('should not log in a user with incorrect credentials', async () => {
    const success = await useAuthStore.getState().login('wrong@example.com', 'wrong');
    expect(success).toBe(false);
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(Cookies.get('auth_token')).toBeUndefined();
  });

  it('should log out a user', async () => {
    await useAuthStore.getState().login('admin@example.com', 'password');
    expect(useAuthStore.getState().isAuthenticated).toBe(true);

    useAuthStore.getState().logout();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(Cookies.get('auth_token')).toBeUndefined();
  });

  it('should check auth state from cookie', () => {
    Cookies.set('auth_token', 'some-token');
    useAuthStore.getState().checkAuth();
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });
});
