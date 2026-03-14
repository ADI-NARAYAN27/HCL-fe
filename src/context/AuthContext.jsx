import { createContext, useContext, useEffect, useState } from 'react';
import { loginUser, registerUser } from '../services/api';
import { storageKeys } from '../data/mockData';
import { logError, logInfo } from '../utils/logger';

const AuthContext = createContext(null);

// AuthProvider owns JWT session state for the whole frontend application.
// The future backend will issue JWTs, and this provider will continue storing
// the token locally and attaching it to API requests through axios interceptors.
export function AuthProvider({ children }) {
  // currentUser represents the signed-in person and powers role-based routing.
  const [currentUser, setCurrentUser] = useState(null);
  // role is stored separately for simple role checks in protected routes.
  const [role, setRole] = useState(null);
  // token mimics the JWT returned by the backend after login or registration.
  const [token, setToken] = useState(null);
  // isAuthLoading prevents route flicker while localStorage is restored.
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Restore any existing session when the app boots in the browser.
  useEffect(() => {
    try {
      logInfo('Restoring authentication state from localStorage');
      console.log('Restoring authentication state from localStorage...');

      const storedUser = localStorage.getItem(storageKeys.authUser);
      const storedToken = localStorage.getItem(storageKeys.token);

      if (storedUser && storedToken) {
        const parsedUser = JSON.parse(storedUser);
        setCurrentUser(parsedUser);
        setRole(parsedUser.role);
        setToken(storedToken);
        logInfo('User session restored', parsedUser.email);
      }
    } catch (error) {
      logError('Failed to restore auth state', error);
      localStorage.removeItem(storageKeys.authUser);
      localStorage.removeItem(storageKeys.token);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  // persistSession stores the mock JWT and user payload. With the real Node.js
  // backend, the token will be signed server-side and validated on each request.
  function persistSession(authPayload) {
    localStorage.setItem(storageKeys.token, authPayload.token);
    localStorage.setItem(storageKeys.authUser, JSON.stringify(authPayload.user));
    setCurrentUser(authPayload.user);
    setRole(authPayload.user.role);
    setToken(authPayload.token);
  }

  // login authenticates the user and saves the returned token locally.
  async function login(credentials) {
    try {
      logInfo('Authentication event: login started', credentials.email);
      console.log('Authentication event: login started');
      const authPayload = await loginUser(credentials);
      persistSession(authPayload);
      logInfo('Authentication event: login successful', authPayload.user.email);
      console.log('Authentication event: login successful');
      return authPayload.user;
    } catch (error) {
      logError('Authentication event: login failed', error);
      console.error('Login failed:', error);
      throw error;
    }
  }

  // register follows the same pattern because many APIs return a JWT
  // immediately after successful account creation.
  async function register(registrationData) {
    try {
      logInfo('Authentication event: registration started', registrationData.email);
      console.log('Authentication event: registration started');
      const authPayload = await registerUser(registrationData);
      persistSession(authPayload);
      logInfo('Authentication event: registration successful', authPayload.user.email);
      console.log('Authentication event: registration successful');
      return authPayload.user;
    } catch (error) {
      logError('Authentication event: registration failed', error);
      console.error('Registration failed:', error);
      throw error;
    }
  }

  // logout removes all client-side auth state. A real backend may also expose
  // a logout or token-revocation endpoint if the team chooses that pattern.
  function logout() {
    logInfo('Authentication event: logout');
    console.log('Authentication event: logout');
    localStorage.removeItem(storageKeys.token);
    localStorage.removeItem(storageKeys.authUser);
    setCurrentUser(null);
    setRole(null);
    setToken(null);
  }

  const value = {
    currentUser,
    role,
    token,
    isAuthLoading,
    isAuthenticated: Boolean(currentUser && token),
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// useAuth exposes auth state and actions without prop drilling.
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
