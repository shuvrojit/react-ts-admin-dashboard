import Cookies from 'js-cookie';

const MOCK_EMAIL = 'admin@example.com';
const MOCK_PASSWORD = 'password';
const AUTH_COOKIE_KEY = 'auth_token';

export const login = (email: string, password: string): boolean => {
  if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
    const fakeToken = 'fake-jwt-token';
    Cookies.set(AUTH_COOKIE_KEY, fakeToken, { expires: 1 }); // Expires in 1 day
    return true;
  }
  return false;
};

export const logout = (): void => {
  Cookies.remove(AUTH_COOKIE_KEY);
};

export const isAuthenticated = (): boolean => {
  return !!Cookies.get(AUTH_COOKIE_KEY);
};
