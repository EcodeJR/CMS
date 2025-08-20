import { useState, useCallback, useEffect } from 'react';
import { api } from '../lib/axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './auth-context';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
      
      // Redirect to login with a return URL if we're not already there
      if (window.location.pathname !== '/login') {
        navigate('/login', { 
          state: { from: window.location.pathname },
          replace: true 
        });
      }
    }
  }, [navigate]);

  // Login function
  const login = useCallback(({ user: userData, accessToken }) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  }, []);

  // Initialize auth state from localStorage
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (token) {
          // If we have a token, verify it with the server
          await api.get('/auth/me');
        } else {
          // No token, ensure we're logged out
          await logout(false);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        await logout(false);
      } finally {
        setLoading(false);
      }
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
