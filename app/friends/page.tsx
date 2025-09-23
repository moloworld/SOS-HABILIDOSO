'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { CyberButton } from '@/components/ui/cyber-button';
import { Users, UserPlus, MessageCircle, Trophy, Search, Filter, Zap, Clock, X, Check } from 'lucide-react'; // Añadido 'Check' aquí
import { User } from '@/types/user';
import { UserProfileDialog } from '@/components/ui/user-profile-dialog'; // Importar el nuevo componente

interface Connection {
  id: string;
  user: User;
  status: 'connected' | 'pending' | 'suggested';
  connectionDate?: string;
  mutualFriends: number;
  compatibility: number;
}

// Mock connections data
const mockConnections: Connection[] = [
  {
    id: '1',
    user: {
      id: '2',
      email: 'maria@example.com',
      username: 'maria_skills',
      displayName: 'María González',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Mediocampista',
      team: 'Las Águilas FC',
      bio: 'Apasionada por el fútbol, especialista en jugadas creativas.',
      followers: 892,
      following: 234,
      posts: 56,
      createdAt: '2024-01-15T10:30:00Z',
      friendIds: ['1'], // María es amiga del usuario actual (id: '1')
    },
    status: 'connected',
    connectionDate: '2024-01-10T14:20:00Z',
    mutualFriends: 12,
    compatibility: 95,
  },
  {
    id: '2',
    user: {
      id: '3',
      email: 'carlos@example.com',
      username: 'carlos_gk',
      displayName: 'Carlos Mendoza',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Portero',
      team: 'Defensores United',
      bio: 'Guardameta con más de 10 años de experiencia.',
      followers: 654,
      following: 187,
      posts: 78,
      createdAt: '2024-01-10T14:20:00Z',
      friendIds: ['1'], // Carlos es amigo del usuario actual (id: '1')
    },
    status: 'connected',
    connectionDate: '2024-01-08T16:45:00Z',
    mutualFriends: 8,
    compatibility: 87,
  },
  {
    id: '3',
    user: {
      id: '4',
      email: 'ana@example.com',
      username: 'ana_striker',
      displayName: 'Ana Rodríguez',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Delantera',
      team: 'Tigres Femenino',
      bio: 'Goleadora nata con instinto natural para el área.',
      followers: 1203,
      following: 456,
      posts: 112,
      createdAt: '2024-01-05T09:15:00Z',
      friendIds: [], // Ana no es amiga del usuario actual
    },
    status: 'pending', // Asumimos que el usuario actual le envió una solicitud
    mutualFriends: 5,
    compatibility: 92,
  },
  {
    id: '4',
    user: {
      id: '5',
      email: 'luis@example.com',
      username: 'luis_defense',
      displayName: 'Luis Ramírez',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Defensor Central',
      team: 'Sporting Club',
      bio: 'Defensor sólido y líder natural.',
      followers: 445,
      following: 123,
      posts: 34,
      createdAt: '2024-01-20T08:45:00Z',
      friendIds: [], // Luis no es amigo del usuario actual
    },
    status: 'suggested',
    mutualFriends: 15,
    compatibility: 89,
  },
  {
    id: '5',
    user: {
      id: '6',
      email: 'sofia@example.com',
      username: 'sofia_wing',
      displayName: 'Sofía Herrera',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Extremo',
      team: 'Velocidad FC',
      bio: 'Velocidad y técnica en las bandas.',
      followers: 678,
      following: 289,
      posts: 67,
      createdAt: '2024-01-18T11:30:00Z',
      friendIds: [], // Sofía no es amiga del usuario actual
    },
    status: 'suggested',
    mutualFriends: 7,
    compatibility: 84,
  },
];

export default function FriendsPage() {
  const { user: currentUser, toggleFriendStatus } = useAuth();
  const router = useRouter();
  const [connections, setConnections] = useState<Connection[]>(mockConnections);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserProfileDialogOpen, setIsUserProfileDialogOpen] = useState(false);
  const [selectedUserForProfile, setSelectedUserForProfile] = useState<User | null>(null);

  useEffect(() => {
    if (!currentUser) {
      router.push('/');
    } else {
      // Update connection statuses based on currentUser's friendIds
      setConnections(prev => prev.map(conn => {
        if (currentUser.friendIds?.includes(conn.user.id)) {
          return { ...conn, status: 'connected' };
        }
        // This mock doesn't handle incoming pending requests, only outgoing.
        // For a real app, you'd fetch actual pending requests.
        return conn;
      }));
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  const handleConnect = async (connectionId: string, currentStatus: 'none' | 'pending' | 'friends') => {
    const targetConnection = connections.find(c => c.id === connectionId);
    if (targetConnection) {
      await toggleFriendStatus(targetConnection.user.id, currentStatus);
      // Update local state to reflect the change
      setConnections(prev =>
        prev.map(conn =>
          conn.id === connectionId
            ? { 
                ...conn, 
                status: currentStatus === 'none' ? 'pending' : 'connected', // Simplified status update
                connectionDate: currentStatus === 'pending' ? new Date().toISOString() : conn.connectionDate
              }
            : conn
        )
      );
    }
  };

  const handleDisconnect = async (connectionId: string) => {
    const targetConnection = connections.find(c => c.id === connectionId);
    if (targetConnection) {
      await toggleFriendStatus(targetConnection.user.id, 'friends'); // Treat as removing a friend
      setConnections(prev =>
        prev.filter(conn => conn.id !== connectionId)
      );
    }
  };

  const handleOpenUserProfile = (user: User) => {
    setSelectedUserForProfile(user);
    setIsUserProfileDialogOpen(true);
  };

  const filteredConnections = connections.filter(conn => {
    const matchesSearch = searchQuery === '' || 
      conn.user.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conn.user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conn.user.position?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filter === 'all' || conn.status === filter;
    
    return matchesSearch && matchesFilter;
  });

  const connectedCount = connections.filter(c => c.status === 'connected').length;
  const pendingCount = connections.filter(c => c.status === 'pending').length;
  const suggestedCount = connections.filter(c => c.status === 'suggested').length;

  const getCompatibilityColor = (compatibility: number) => {
    if (compatibility >= 90) return 'text-neon-green';
    if (compatibility >= 80) return 'text-neon-blue';
    if (compatibility >= 70) return 'text-yellow-400';
    return 'text-gray-400';
  };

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
                  <Users className="text-neon-green" />
                  <span>Conexiones Habilidosas</span>
                </h1>
                <p className="text-gray-400">Conecta con jugadores que comparten tu pasión</p>
              </div>
              <CyberButton className="flex items-center space-x-2">
                <Search size={16} />
                <span>Buscar Habilidosos</span>
              </CyberButton>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-green">{connectedCount}</div>
                <div className="text-sm text-gray-400">Conectados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{pendingCount}</div>
                <div className="text-sm text-gray-400">Pendientes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-blue">{suggestedCount}</div>
                <div className="text-sm text-gray-400">Sugeridos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">
                  {connections.length > 0 ? Math.round(connections.reduce((sum, c) => sum + c.compatibility, 0) / connections.length) : 0}%
                </div>
                <div className="text-sm text-gray-400">Compatibilidad</div>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar habilidosos..."
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Filter className="text-gray-400" size={16} />
                {[
                  { key: 'all', label: 'Todos', count: connections.length },
                  { key: 'connected', label: 'Conectados', count: connectedCount },
                  { key: 'pending', label: 'Pendientes', count: pendingCount },
                  { key: 'suggested', label: 'Sugeridos', count: suggestedCount },
                ].map((filterOption) => (
                  <button
                    key={filterOption.key}
                    onClick={() => setFilter(filterOption.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                      filter === filterOption.key
                        ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    <span>{filterOption.label}</span>
                    <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                      {filterOption.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Connections List */}
          <div className="space-y-4">
            {filteredConnections.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <Users className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-white mb-2">No se encontraron conexiones</h3>
                <p className="text-gray-400 mb-4">Intenta con otros términos de búsqueda</p>
                <CyberButton>Buscar Habilidosos</CyberButton>
              </div>
            ) : (
              filteredConnections.map((connection) => (
                <div key={connection.id} className="football-card p-6">
                  <div className="flex items-center space-x-4">
                    <button 
                      onClick={() => handleOpenUserProfile(connection.user)}
                      className="relative group"
                    >
                      <img
                        src={connection.user.avatar}
                        alt={connection.user.displayName}
                        className="w-16 h-16 rounded-full ring-2 ring-neon-green/50 group-hover:ring-neon-blue transition-all duration-300"
                      />
                      {connection.status === 'connected' && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-neon-green rounded-full flex items-center justify-center">
                          <Zap size={12} className="text-white" />
                        </div>
                      )}
                    </button>
                    
                    <div className="flex-1">
                      <button 
                        onClick={() => handleOpenUserProfile(connection.user)}
                        className="flex items-center space-x-2 mb-1 group"
                      >
                        <h3 className="text-lg font-semibold text-white group-hover:text-neon-green transition-colors">{connection.user.displayName}</h3>
                        <span className="text-gray-400 group-hover:text-white transition-colors">@{connection.user.username}</span>
                        {connection.status === 'connected' && (
                          <Trophy className="text-yellow-400" size={16} />
                        )}
                      </button>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mb-2">
                        {connection.user.position && (
                          <span className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-neon-green rounded-full"></div>
                            <span>{connection.user.position}</span>
                          </span>
                        )}
                        {connection.user.team && (
                          <span>{connection.user.team}</span>
                        )}
                      </div>
                      
                      {connection.user.bio && (
                        <p className="text-gray-300 text-sm mb-3 line-clamp-2">{connection.user.bio}</p>
                      )}
                      
                      <div className="flex items-center space-x-6 text-sm">
                        <div className="flex items-center space-x-1">
                          <Users size={14} className="text-gray-400" />
                          <span className="text-gray-400">{connection.mutualFriends} amigos en común</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Zap size={14} className={getCompatibilityColor(connection.compatibility)} />
                          <span className={getCompatibilityColor(connection.compatibility)}>
                            {connection.compatibility}% compatibilidad
                          </span>
                        </div>
                        {connection.connectionDate && (
                          <span className="text-gray-500">
                            Conectados desde {new Date(connection.connectionDate).toLocaleDateString('es-ES')}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      {connection.status === 'suggested' && (
                        <CyberButton
                          onClick={() => handleConnect(connection.id, 'none')}
                          className="flex items-center space-x-2"
                        >
                          <UserPlus size={16} />
                          <span>Conectar</span>
                        </CyberButton>
                      )}
                      
                      {connection.status === 'pending' && (
                        <CyberButton
                          onClick={() => handleConnect(connection.id, 'pending')}
                          variant="outline"
                          className="flex items-center space-x-2"
                        >
                          <Check size={16} />
                          <span>Aceptar</span>
                        </CyberButton>
                      )}
                      
                      {connection.status === 'connected' && (
                        <>
                          <CyberButton
                            variant="outline"
                            className="flex items-center space-x-2"
                          >
                            <MessageCircle size={16} />
                            <span>Mensaje</span>
                          </CyberButton>
                          <button
                            onClick={() => handleDisconnect(connection.id)}
                            className="text-red-400 hover:text-red-300 text-sm transition-colors"
                          >
                            Desconectar
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Suggested Connections */}
          {filter === 'all' && searchQuery === '' && (
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                <Zap className="text-neon-green" />
                <span>Habilidosos que podrían interesarte</span>
              </h2>
              <div className="grid lg:grid-cols-2 gap-4">
                {connections.filter(c => c.status === 'suggested').slice(0, 4).map((connection) => (
                  <div key={connection.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <button 
                      onClick={() => handleOpenUserProfile(connection.user)}
                      className="group"
                    >
                      <img
                        src={connection.user.avatar}
                        alt={connection.user.displayName}
                        className="w-12 h-12 rounded-full ring-2 ring-neon-green/30 group-hover:ring-neon-blue transition-all duration-300"
                      />
                    </button>
                    <div className="flex-1">
                      <button 
                        onClick={() => handleOpenUserProfile(connection.user)}
                        className="block text-left"
                      >
                        <h4 className="font-medium text-white group-hover:text-neon-green transition-colors">{connection.user.displayName}</h4>
                        <p className="text-sm text-gray-400 group-hover:text-white transition-colors">@{connection.user.username}</p>
                        {connection.user.position && (
                          <p className="text-xs text-neon-green">{connection.user.position}</p>
                        )}
                      </button>
                      <div className="flex items-center space-x-2 text-xs mt-1">
                        <span className={getCompatibilityColor(connection.compatibility)}>
                          {connection.compatibility}% compatibilidad
                        </span>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-500">{connection.mutualFriends} amigos en común</span>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-2">
                      <CyberButton 
                        size="sm" 
                        onClick={() => handleConnect(connection.id, 'none')}
                      >
                        Conectar
                      </CyberButton>
                      <CyberButton 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleOpenUserProfile(connection.user)}
                      >
                        Ver Perfil
                      </CyberButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <MobileNav />

      {isUserProfileDialogOpen && selectedUserForProfile && (
        <UserProfileDialog
          isOpen={isUserProfileDialogOpen}
          onClose={() => setIsUserProfileDialogOpen(false)}
          profileUser={selectedUserForProfile}
        />
      )}
    </div>
  );
}