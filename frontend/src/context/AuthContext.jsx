import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('velora_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  const persistSession = (payload) => {
    localStorage.setItem('velora_token', payload.token);
    localStorage.setItem('velora_user', JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('velora_token');

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get('/auth/me');
      const nextUser = {
        id: data.user._id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        avatar: data.user.avatar,
        phone: data.user.phone,
        addresses: data.user.addresses,
        preferences: data.user.preferences
      };
      localStorage.setItem('velora_user', JSON.stringify(nextUser));
      setUser(nextUser);
    } catch {
      localStorage.removeItem('velora_token');
      localStorage.removeItem('velora_user');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    persistSession(data);
    toast.success(`Welcome back, ${data.user.name}`);
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    persistSession(data);
    toast.success('Your Velora account is ready');
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('velora_token');
      localStorage.removeItem('velora_user');
      setUser(null);
      toast.success('Logged out');
    }
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      refreshUser,
      setUser
    }),
    [user, loading, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
