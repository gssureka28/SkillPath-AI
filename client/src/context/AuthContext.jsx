import { createContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../services/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('skillpath_token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const data = await authApi.getProfile();
      setUser(data.student);
    } catch {
      localStorage.removeItem('skillpath_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async (email, password) => {
    const data = await authApi.login({ email, password });
    localStorage.setItem('skillpath_token', data.token);
    setUser(data.student);
    return data.student;
  };

  const register = async (formData) => {
    const data = await authApi.register(formData);
    localStorage.setItem('skillpath_token', data.token);
    setUser(data.student);
    return data.student;
  };

  const updateUserProfile = async (updates) => {
    const data = await authApi.updateProfile(updates);
    setUser(data.student);
    return data.student;
  };

  const logout = () => {
    localStorage.removeItem('skillpath_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUserProfile, refreshUser: loadUser }}>
      {children}
    </AuthContext.Provider>
  );
}
