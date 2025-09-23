'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { CyberButton } from '@/components/ui/cyber-button';
import { Bell, Heart, MessageCircle, UserPlus, Trophy, Check, X } from 'lucide-react';
import { Notification } from '@/types/user';

// Mock notifications data
const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    type: 'like',
    fromUser: {
      id: '2',
      username: 'maria_skills',
      displayName: 'María González',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: '',
      followers: 0,
      following: 0,
      posts: 0,
      createdAt: '',
    },
    postId: '1',
    message: 'le gustó tu publicación sobre el entrenamiento de hoy',
    read: false,
    createdAt: '2024-01-15T14:30:00Z',
  },
  {
    id: '2',
    userId: '1',
    type: 'comment',
    fromUser: {
      id: '3',
      username: 'carlos_gk',
      displayName: 'Carlos Mendoza',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: '',
      followers: 0,
      following: 0,
      posts: 0,
      createdAt: '',
    },
    postId: '2',
    message: 'comentó en tu publicación: "¡Excelente técnica!"',
    read: false,
    createdAt: '2024-01-15T13:15:00Z',
  },
  {
    id: '3',
    userId: '1',
    type: 'follow',
    fromUser: {
      id: '4',
      username: 'ana_striker',
      displayName: 'Ana Rodríguez',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: '',
      followers: 0,
      following: 0,
      posts: 0,
      createdAt: '',
    },
    message: 'comenzó a seguirte',
    read: true,
    createdAt: '2024-01-15T10:45:00Z',
  },
  {
    id: '4',
    userId: '1',
    type: 'friend_request',
    fromUser: {
      id: '5',
      username: 'luis_defense',
      displayName: 'Luis Ramírez',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: '',
      followers: 0,
      following: 0,
      posts: 0,
      createdAt: '',
    },
    message: 'te envió una solicitud de conexión habilidosa',
    read: false,
    createdAt: '2024-01-15T09:20:00Z',
  },
];

export default function NotificationsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="text-red-400" size={20} />;
      case 'comment':
        return <MessageCircle className="text-neon-blue" size={20} />;
      case 'follow':
        return <UserPlus className="text-neon-green" size={20} />;
      case 'friend_request':
        return <Trophy className="text-yellow-400" size={20} />;
      default:
        return <Bell className="text-gray-400" size={20} />;
    }
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const handleFriendRequest = (notificationId: string, accept: boolean) => {
    // Handle friend request logic here
    setNotifications(prev =>
      prev.filter(notif => notif.id !== notificationId)
    );
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'unread') return !notif.read;
    if (filter === 'connections') return notif.type === 'friend_request';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen">
      <Sidebar />
      
      <main className="pb-20 lg:ml-64 lg:pb-0">
        <div className="max-w-4xl mx-auto p-4 space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
                  <Bell className="text-neon-green" />
                  <span>Notificaciones</span>
                  {unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </h1>
                <p className="text-gray-400">Mantente al día con todas las interacciones</p>
              </div>
              <CyberButton 
                variant="outline"
                onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
              >
                Marcar todo como leído
              </CyberButton>
            </div>

            {/* Filters */}
            <div className="flex space-x-2">
              {[
                { key: 'all', label: 'Todas' },
                { key: 'unread', label: 'No leídas' },
                { key: 'connections', label: 'Conexiones' },
              ].map((filterOption) => (
                <button
                  key={filterOption.key}
                  onClick={() => setFilter(filterOption.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    filter === filterOption.key
                      ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {filterOption.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notifications List */}
          <div className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <Bell className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-white mb-2">No hay notificaciones</h3>
                <p className="text-gray-400">Cuando tengas nuevas interacciones aparecerán aquí</p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`football-card p-4 cursor-pointer transition-all duration-300 ${
                    !notification.read ? 'border-neon-green/50 bg-neon-green/5' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    <img
                      src={notification.fromUser.avatar}
                      alt={notification.fromUser.displayName}
                      className="w-12 h-12 rounded-full ring-2 ring-neon-green/30"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-white">
                          {notification.fromUser.displayName}
                        </span>
                        <span className="text-gray-400 text-sm">
                          @{notification.fromUser.username}
                        </span>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-neon-green rounded-full"></div>
                        )}
                      </div>
                      
                      <p className="text-gray-300 mt-1">{notification.message}</p>
                      
                      <p className="text-gray-500 text-sm mt-2">
                        {new Date(notification.createdAt).toLocaleDateString('es-ES', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    
                    {notification.type === 'friend_request' && (
                      <div className="flex space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleFriendRequest(notification.id, true);
                          }}
                          className="p-2 bg-neon-green/20 hover:bg-neon-green/40 rounded-lg transition-colors"
                        >
                          <Check className="text-neon-green" size={16} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleFriendRequest(notification.id, false);
                          }}
                          className="p-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg transition-colors"
                        >
                          <X className="text-red-400" size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}