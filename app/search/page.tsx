'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { CyberButton } from '@/components/ui/cyber-button';
import { Search, Filter, UserPlus, MapPin } from 'lucide-react';
import { User } from '@/types/user';

// Mock data for search results
const mockUsers: User[] = [
  {
    id: '2',
    email: 'maria@example.com',
    username: 'maria_skills',
    displayName: 'María González',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    position: 'Mediocampista',
    team: 'Las Águilas FC',
    bio: 'Apasionada por el fútbol, especialista en jugadas creativas y pases precisos.',
    followers: 892,
    following: 234,
    posts: 56,
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '3',
    email: 'carlos@example.com',
    username: 'carlos_gk',
    displayName: 'Carlos Mendoza',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    position: 'Portero',
    team: 'Defensores United',
    bio: 'Guardameta con más de 10 años de experiencia. Siempre listo para el desafío.',
    followers: 654,
    following: 187,
    posts: 78,
    createdAt: '2024-01-10T14:20:00Z',
  },
  {
    id: '4',
    email: 'ana@example.com',
    username: 'ana_striker',
    displayName: 'Ana Rodríguez',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    position: 'Delantera',
    team: 'Tigres Femenino',
    bio: 'Goleadora nata con un instinto natural para el área rival. Máxima anotadora de la liga.',
    followers: 1203,
    following: 456,
    posts: 112,
    createdAt: '2024-01-05T09:15:00Z',
  },
  {
    id: '5',
    email: 'luis@example.com',
    username: 'luis_defense',
    displayName: 'Luis Ramírez',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    position: 'Defensor Central',
    team: 'Sporting Club',
    bio: 'Defensor sólido y líder natural. La defensa es mi pasión.',
    followers: 445,
    following: 123,
    posts: 34,
    createdAt: '2024-01-20T08:45:00Z',
  },
];

export default function SearchPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>(mockUsers);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [followingUsers, setFollowingUsers] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  useEffect(() => {
    let filtered = mockUsers;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(u => 
        u.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.position?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.team?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply position filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(u => 
        u.position?.toLowerCase().includes(activeFilter.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  }, [searchQuery, activeFilter]);

  if (!user) return null;

  const handleFollow = (userId: string) => {
    setFollowingUsers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  };

  const positions = ['all', 'portero', 'defensor', 'mediocampista', 'delantero'];

  return (
    <div className="min-h-screen">
      <Sidebar />
      
      <main className="pb-20 lg:ml-64 lg:pb-0">
        <div className="max-w-4xl mx-auto p-4 space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center space-x-2 mb-2">
                  <Search className="text-neon-green" />
                  <span>Buscar Jugadores</span>
                </h1>
                <p className="text-gray-400">Descubre y conecta con jugadores de todo el mundo</p>
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por nombre, usuario, posición o equipo..."
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                />
              </div>

              {/* Filters */}
              <div className="flex items-center space-x-2 flex-wrap">
                <Filter className="text-gray-400 mr-2" size={16} />
                {positions.map((position) => (
                  <button
                    key={position}
                    onClick={() => setActiveFilter(position)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      activeFilter === position
                        ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {position === 'all' ? 'Todos' : position.charAt(0).toUpperCase() + position.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">
                Resultados ({filteredUsers.length})
              </h2>
            </div>

            {filteredUsers.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <Search className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-white mb-2">No se encontraron resultados</h3>
                <p className="text-gray-400">Intenta con otros términos de búsqueda</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredUsers.map((searchUser) => (
                  <div key={searchUser.id} className="football-card p-6">
                    <div className="flex items-center space-x-4">
                      <img
                        src={searchUser.avatar}
                        alt={searchUser.displayName}
                        className="w-16 h-16 rounded-full ring-2 ring-neon-green/50"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-lg font-semibold text-white">{searchUser.displayName}</h3>
                          <span className="text-gray-400">@{searchUser.username}</span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-400 mb-2">
                          {searchUser.position && (
                            <span className="flex items-center space-x-1">
                              <div className="w-2 h-2 bg-neon-green rounded-full"></div>
                              <span>{searchUser.position}</span>
                            </span>
                          )}
                          {searchUser.team && (
                            <span className="flex items-center space-x-1">
                              <MapPin size={14} />
                              <span>{searchUser.team}</span>
                            </span>
                          )}
                        </div>
                        
                        {searchUser.bio && (
                          <p className="text-gray-300 text-sm mb-3 line-clamp-2">{searchUser.bio}</p>
                        )}
                        
                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                          <span>{searchUser.followers} seguidores</span>
                          <span>{searchUser.posts} publicaciones</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2">
                        <CyberButton
                          onClick={() => handleFollow(searchUser.id)}
                          variant={followingUsers.has(searchUser.id) ? 'outline' : 'primary'}
                          className="flex items-center space-x-2"
                        >
                          <UserPlus size={16} />
                          <span>
                            {followingUsers.has(searchUser.id) ? 'Siguiendo' : 'Seguir'}
                          </span>
                        </CyberButton>
                        
                        <CyberButton variant="ghost" size="sm">
                          Ver Perfil
                        </CyberButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Suggested Users */}
          {searchQuery === '' && (
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Jugadores Sugeridos</h2>
              <div className="grid lg:grid-cols-2 gap-4">
                {mockUsers.slice(0, 4).map((suggestedUser) => (
                  <div key={suggestedUser.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <img
                      src={suggestedUser.avatar}
                      alt={suggestedUser.displayName}
                      className="w-12 h-12 rounded-full ring-2 ring-neon-green/30"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-white">{suggestedUser.displayName}</h4>
                      <p className="text-sm text-gray-400">@{suggestedUser.username}</p>
                      {suggestedUser.position && (
                        <p className="text-xs text-neon-green">{suggestedUser.position}</p>
                      )}
                    </div>
                    <CyberButton size="sm" variant="outline">
                      Seguir
                    </CyberButton>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}