'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { CyberButton } from '@/components/ui/cyber-button';
import { Camera, Edit2, MapPin, Calendar, Users, Image as ImageIcon } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: '',
    bio: '',
    position: '',
    team: '',
    interests: '', // Nuevo campo para intereses
  });

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    
    setFormData({
      displayName: user.displayName || '',
      bio: user.bio || '',
      position: user.position || '',
      team: user.team || '',
      interests: user.interests?.join(', ') || '', // Convertir array a string para el input
    });
  }, [user, router]);

  if (!user) return null;

  const handleSave = async () => {
    const interestsArray = formData.interests.split(',').map(interest => interest.trim()).filter(interest => interest !== '');
    await updateProfile({ ...formData, interests: interestsArray });
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      
      <main className="pb-20 lg:ml-64 lg:pb-0">
        <div className="max-w-4xl mx-auto p-4 space-y-6">
          {/* Cover Photo & Profile */}
          <div className="glass-card overflow-hidden">
            {/* Cover Photo */}
            <div className="relative h-48 lg:h-64">
              <img
                src={user.coverPhoto || 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1200'}
                alt="Cover"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <button className="absolute top-4 right-4 p-2 bg-black/20 backdrop-blur-sm rounded-lg text-white hover:bg-black/40 transition-colors">
                <Camera size={20} />
              </button>
            </div>

            {/* Profile Info */}
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-end lg:space-x-6 -mt-20 lg:-mt-16 relative z-10">
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.displayName}
                    className="w-32 h-32 rounded-full ring-4 ring-neon-green/50 mx-auto lg:mx-0"
                  />
                  <button className="absolute bottom-2 right-2 p-2 bg-neon-green rounded-full text-white hover:bg-neon-green/80 transition-colors">
                    <Camera size={16} />
                  </button>
                </div>

                <div className="flex-1 text-center lg:text-left mt-4 lg:mt-0">
                  {isEditing ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        name="displayName"
                        value={formData.displayName}
                        onChange={handleChange}
                        className="text-2xl font-bold bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-white w-full lg:w-auto"
                      />
                      <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Cuéntanos sobre ti..."
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-gray-300 placeholder-gray-500 resize-none"
                        rows={3}
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <h1 className="text-2xl lg:text-3xl font-bold text-white">{user.displayName}</h1>
                      <p className="text-gray-400">@{user.username}</p>
                      {user.bio && (
                        <p className="text-gray-300 max-w-md">{user.bio}</p>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-center lg:justify-start space-x-6 mt-4 text-sm text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Users size={16} />
                      <span>{user.followers} seguidores</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>{user.following} siguiendo</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>Se unió en enero 2024</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 lg:mt-0">
                  {isEditing ? (
                    <div className="flex space-x-2">
                      <CyberButton onClick={handleSave}>
                        Guardar
                      </CyberButton>
                      <CyberButton 
                        variant="outline" 
                        onClick={() => setIsEditing(false)}
                      >
                        Cancelar
                      </CyberButton>
                    </div>
                  ) : (
                    <CyberButton 
                      onClick={() => setIsEditing(true)}
                      className="flex items-center space-x-2"
                    >
                      <Edit2 size={16} />
                      <span>Editar Perfil</span>
                    </CyberButton>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Football Info */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Información General</h2>
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Posición/Rol</label>
                    <input
                      type="text"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      placeholder="Ej: Delantero, Bailarín, Músico"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Equipo/Grupo Actual</label>
                    <input
                      type="text"
                      name="team"
                      value={formData.team}
                      onChange={handleChange}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      placeholder="Ej: Los Habilidosos FC, Banda Sonora"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Intereses (separados por comas)</label>
                    <input
                      type="text"
                      name="interests"
                      value={formData.interests}
                      onChange={handleChange}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                      placeholder="Ej: fútbol, música electrónica, arte digital, baile urbano"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-neon-green rounded-full"></div>
                    <div>
                      <p className="text-gray-400 text-sm">Posición/Rol</p>
                      <p className="text-white font-medium">{user.position || 'No especificada'}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-neon-blue rounded-full"></div>
                    <div>
                      <p className="text-gray-400 text-sm">Equipo/Grupo</p>
                      <p className="text-white font-medium">{user.team || 'Independiente'}</p>
                    </div>
                  </div>
                  {user.interests && user.interests.length > 0 && (
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-purple-400 rounded-full mt-1.5"></div>
                      <div>
                        <p className="text-gray-400 text-sm">Intereses</p>
                        <p className="text-white font-medium flex flex-wrap gap-2">
                          {user.interests.map((interest, index) => (
                            <span key={index} className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                              {interest}
                            </span>
                          ))}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Estadísticas</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-neon-green">{user.posts}</div>
                  <div className="text-sm text-gray-400">Publicaciones</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-neon-blue">156</div>
                  <div className="text-sm text-gray-400">Me gusta totales</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">89</div>
                  <div className="text-sm text-gray-400">Celebraciones</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">23</div>
                  <div className="text-sm text-gray-400">Momentos Destacados</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Actividad Reciente</h2>
              <CyberButton variant="outline" className="flex items-center space-x-2">
                <ImageIcon size={16} />
                <span>Ver Galería</span>
              </CyberButton>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="aspect-square bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-colors cursor-pointer">
                  <img
                    src={`https://images.pexels.com/photos/${item === 1 ? '274422' : item === 2 ? '1884574' : item === 3 ? '1618269' : '3621104'}/pexels-photo-${item === 1 ? '274422' : item === 2 ? '1884574' : item === 3 ? '1618269' : '3621104'}.jpeg?auto=compress&cs=tinysrgb&w=400`}
                    alt={`Activity ${item}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}