'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types/user';
import { toast } from 'sonner'; // Importar toast para notificaciones
import { ThemeProvider } from 'next-themes'; // Import ThemeProvider

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User>) => Promise<void>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<void>;
  toggleFriendStatus: (targetUserId: string, currentStatus: 'none' | 'pending' | 'friends') => Promise<void>;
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
      friendIds: ['2', '3'], // Mock friends
      interests: ['fútbol', 'videojuegos', 'tecnología'], // Intereses de ejemplo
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
      friendIds: [],
      interests: userData.interests || [], // Guardar los intereses del registro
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

  const toggleFriendStatus = async (targetUserId: string, currentStatus: 'none' | 'pending' | 'friends') => {
    if (!user) {
      toast.error('Debes iniciar sesión para gestionar conexiones.');
      return;
    }

    let updatedFriendIds = [...(user.friendIds || [])];
    let message = '';

    switch (currentStatus) {
      case 'none':
        // Simulate sending a request (add to pending, for now just add to friends)
        updatedFriendIds.push(targetUserId);
        message = 'Solicitud de conexión enviada.';
        break;
      case 'pending':
        // Simulate accepting a request (already in friendIds, just change status if we had one)
        // For this mock, 'pending' means it's already in friendIds, so we just confirm.
        message = 'Solicitud de conexión aceptada.';
        break;
      case 'friends':
        // Simulate removing a friend
        updatedFriendIds = updatedFriendIds.filter(id => id !== targetUserId);
        message = 'Conexión eliminada.';
        break;
    }

    const updatedUser = { ...user, friendIds: updatedFriendIds };
    setUser(updatedUser);
    localStorage.setItem('sos-user', JSON.stringify(updatedUser));
    toast.success(message);
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    toggleFriendStatus,
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="cyber-green" themes={['cyber-green', 'ocean-blue', 'fire-red']}>
      <AuthContext.Provider value={value}>
        {children}
      </AuthContext.Provider>
    </ThemeProvider>
  );
}