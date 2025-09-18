'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types/user';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User>) => Promise<void>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('sos-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call - replace with Supabase authentication
    const mockUser: User = {
      id: '1',
      email,
      username: email.split('@')[0],
      displayName: 'Usuario Habilidoso',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      coverPhoto: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1200',
      position: 'Delantero',
      team: 'Los Habilidosos FC',
      bio: 'Apasionado del fútbol, siempre buscando mejorar mis habilidades en el campo.',
      followers: 1250,
      following: 340,
      posts: 89,
      createdAt: new Date().toISOString(),
    };
    
    setUser(mockUser);
    localStorage.setItem('sos-user', JSON.stringify(mockUser));
  };

  const register = async (userData: Partial<User>) => {
    // Simulate API call - replace with Supabase registration
    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email || '',
      username: userData.username || '',
      displayName: userData.displayName || '',
      avatar: userData.avatar || 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      coverPhoto: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1200',
      position: userData.position || '',
      team: userData.team || '',
      bio: userData.bio || '',
      followers: 0,
      following: 0,
      posts: 0,
      createdAt: new Date().toISOString(),
    };
    
    setUser(newUser);
    localStorage.setItem('sos-user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sos-user');
  };

  const updateProfile = async (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('sos-user', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}