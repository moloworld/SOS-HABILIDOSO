'use client';

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CyberButton } from '@/components/ui/cyber-button';
import { X, User as UserIcon, MapPin, Calendar, Users, Trophy, MessageCircle, UserPlus, Check, Clock } from 'lucide-react';
import { User } from '@/types/user';
import { useAuth } from '@/components/providers/providers';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation'; // Importar useRouter

interface UserProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
  profileUser: User; // El usuario cuyo perfil se está viendo
}

export function UserProfileDialog({ isOpen, onClose, profileUser }: UserProfileDialogProps) {
  const { user: currentUser, toggleFriendStatus } = useAuth();
  const router = useRouter(); // Inicializar useRouter
  const [friendStatus, setFriendStatus] = useState<'none' | 'pending' | 'friends'>('none');

  useEffect(() => {
    if (currentUser && profileUser) {
      if (currentUser.friendIds?.includes(profileUser.id)) {
        setFriendStatus('friends');
      } else {
        // For simplicity, we'll assume 'pending' if not friends and not current user
        // In a real app, you'd check a separate 'pendingRequests' list
        setFriendStatus('none'); 
      }
    }
  }, [currentUser, profileUser]);

  const handleFriendAction = async () => {
    if (!currentUser) {
      toast.error('Debes iniciar sesión para gestionar conexiones.');
      return;
    }
    if (currentUser.id === profileUser.id) {
      toast.info('No puedes enviarte una solicitud a ti mismo.');
      return;
    }

    await toggleFriendStatus(profileUser.id, friendStatus);
    // Update local status based on the action
    if (friendStatus === 'none') {
      setFriendStatus('pending'); // Simulate request sent
    } else if (friendStatus === 'pending') {
      setFriendStatus('friends'); // Simulate request accepted
    } else if (friendStatus === 'friends') {
      setFriendStatus('none'); // Simulate friend removed
    }
  };

  const handleViewFullProfile = () => {
    onClose(); // Close the dialog
    router.push(`/users/${profileUser.id}`); // Navigate to the full profile page
  };

  if (!profileUser) return null;

  const getFriendButton = () => {
    if (currentUser?.id === profileUser.id) {
      return (
        <CyberButton variant="outline" disabled>
          <UserIcon size={16} className="mr-2" />
          <span>Tu Perfil</span>
        </CyberButton>
      );
    }

    switch (friendStatus) {
      case 'none':
        return (
          <CyberButton onClick={handleFriendAction}>
            <UserPlus size={16} className="mr-2" />
            <span>Conectar</span>
          </CyberButton>
        );
      case 'pending':
        return (
          <CyberButton variant="secondary" onClick={handleFriendAction}>
            <Clock size={16} className="mr-2" />
            <span>Solicitud Pendiente</span>
          </CyberButton>
        );
      case 'friends':
        return (
          <div className="flex flex-wrap gap-2"> {/* Modificado: flex-wrap gap-2 */}
            <CyberButton variant="outline">
              <MessageCircle size={16} className="mr-2" />
              <span>Mensaje</span>
            </CyberButton>
            <CyberButton variant="destructive" onClick={handleFriendAction}>
              <X size={16} className="mr-2" />
              <span>Desconectar</span>
            </CyberButton>
          </div>
        );
      default:
        return null;
    }
  };

  const formatJoinDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl glass-card border-neon-green/20 p-0">
        <div className="relative">
          {/* Cover Photo */}
          <div className="h-32 lg:h-48 bg-gradient-to-r from-neon-blue/30 to-purple-500/30 flex items-center justify-center">
            <img
              src={profileUser.coverPhoto || 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1200'}
              alt="Cover"
              className="w-full h-full object-cover absolute inset-0 opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Profile Info */}
          <div className="p-6 -mt-16 relative z-10">
            <div className="flex flex-col items-center text-center">
              <img
                src={profileUser.avatar}
                alt={profileUser.displayName}
                className="w-28 h-28 rounded-full ring-4 ring-neon-green/50 mb-4"
              />
              <h1 className="text-3xl font-bold text-white">{profileUser.displayName}</h1>
              <p className="text-gray-400 text-lg">@{profileUser.username}</p>
              {profileUser.bio && (
                <p className="text-gray-300 max-w-md mt-3 text-center">{profileUser.bio}</p>
              )}
            </div>

            <div className="flex flex-wrap justify-center mt-6 gap-2"> {/* Modificado: flex-wrap justify-center gap-2 */}
              {getFriendButton()}
              <CyberButton variant="outline" onClick={handleViewFullProfile}>
                <UserIcon size={16} className="mr-2" />
                <span>Ver Perfil Completo</span>
              </CyberButton>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center mt-8 border-t border-white/10 pt-6">
              <div>
                <div className="text-2xl font-bold text-neon-green">{profileUser.followers}</div>
                <div className="text-sm text-gray-400">Seguidores</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-neon-blue">{profileUser.following}</div>
                <div className="text-sm text-gray-400">Siguiendo</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{profileUser.posts}</div>
                <div className="text-sm text-gray-400">Publicaciones</div>
              </div>
            </div>

            <div className="space-y-4 mt-8 border-t border-white/10 pt-6">
              <h2 className="text-xl font-bold text-white mb-4">Información Futbolística</h2>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-neon-green rounded-full"></div>
                <div>
                  <p className="text-gray-400 text-sm">Posición</p>
                  <p className="text-white font-medium">{profileUser.position || 'No especificada'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-neon-blue rounded-full"></div>
                <div>
                  <p className="text-gray-400 text-sm">Equipo</p>
                  <p className="text-white font-medium">{profileUser.team || 'Agente libre'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar size={20} className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-sm">Miembro desde</p>
                  <p className="text-white font-medium">{formatJoinDate(profileUser.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/50 rounded-lg text-white hover:bg-black/70 transition-colors"
        >
          <X size={20} />
        </button>
      </DialogContent>
    </Dialog>
  );
}