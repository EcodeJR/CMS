import { useState, useCallback, useEffect } from 'react';
import { api } from '../lib/axios';
import { AuthContext } from './auth-context';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(true);

  // Logout function with useCallback to prevent recreation
  const logout = useCallback(async (callApi = true) => {
    try {
      if (callApi) {
        await api.post('/auth/logout');
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear all auth-related data
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      setUser(null);
      
    }
    }, []);

  // Login function
  const login = useCallback(({ user: userData, accessToken }) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  }, []);

  // Initialize auth state from localStorage
    useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          // If we have a token, verify it with the server
          await api.get('/auth/me');
        } catch (error) {
          console.error('Auth check failed:', error);
          await logout(false); // Logout if token is invalid
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, [logout]);

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
