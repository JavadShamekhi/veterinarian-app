import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiClient } from '@/api/clients.ts';
import { AuthResponse, LoginCredentials, RegisterData, User } from '@/api/types.ts';
import { useNavigate } from 'react-router';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const { data } = await apiClient.get<User>('/user/me');
        setUser(data);
      } catch (error) {
        console.log('Auth check failed:', error);
        logout();
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);

      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('app_user_role', data.user.role);
      setUser(data?.user);
    } catch (error) {
      throw error;
    }
  };

  const register = async (credentials: RegisterData) => {
    try {
      // Call Go API: POST /register
      const { data } = await apiClient.post<AuthResponse>('/auth/register', credentials);

      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('app_user_role', data.user.role);
      setUser(data.user);
    } catch (error) {
      throw error;
    }
  };

  // 4. Logout Function
  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('app_user_role');
    setUser(null);
    navigate('/auth/signin');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};