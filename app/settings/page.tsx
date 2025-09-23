'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { CyberButton } from '@/components/ui/cyber-button';
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  HelpCircle,
  LogOut,
  Camera,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';
import { useTheme } from 'next-themes'; // Import useTheme
import { cn } from '@/lib/utils'; // Import cn for conditional classNames

export default function SettingsPage() {
  const { user, updateProfile, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    bio: '',
    position: '',
    team: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [notifications, setNotifications] = useState({
    likes: true,
    comments: true,
    follows: true,
    friendRequests: true,
    email: false,
    push: true,
  });
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showStats: true,
    allowMessages: 'friends',
  });

  const { theme, setTheme } = useTheme(); // Use the theme hook

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    
    setFormData({
      displayName: user.displayName || '',
      email: user.email || '',
      bio: user.bio || '',
      position: user.position || '',
      team: user.team || '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  }, [user, router]);

  if (!user) return null;

  const handleSave = async () => {
    await updateProfile({
      displayName: formData.displayName,
      bio: formData.bio,
      position: formData.position,
      team: formData.team,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'notifications', label: 'Notificaciones', icon: Bell },
    { id: 'privacy', label: 'Privacidad', icon: Shield },
    { id: 'appearance', label: 'Apariencia', icon: Palette },
    { id: 'help', label: 'Ayuda', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen">
      <Sidebar />
      
      <main className="pb-20 lg:ml-64 lg:pb-0">
        <div className="max-w-6xl mx-auto p-4 space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <h1 className="text-2xl font-bold text-white flex items-center space-x-2 mb-2">
              <Settings className="text-neon-green" />
              <span>Configuración</span>
            </h1>
            <p className="text-gray-400">Personaliza tu experiencia en SOS-HABILIDOSO</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="glass-card p-4 space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 text-left ${
                      activeTab === tab.id
                        ? 'bg-neon-green/20 text-neon-green border border-neon-green/30'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <tab.icon size={20} />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
                
                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={logout}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all duration-300"
                  >
                    <LogOut size={20} />
                    <span className="font-medium">Cerrar Sesión</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <div className="glass-card p-6">
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">Información del Perfil</h2>
                    
                    {/* Avatar Section */}
                    <div className="flex items-center space-x-6">
                      <div className="relative">
                        <img
                          src={user.avatar}
                          alt={user.displayName}
                          className="w-24 h-24 rounded-full ring-2 ring-neon-green/50"
                        />
                        <button className="absolute bottom-0 right-0 p-2 bg-neon-green rounded-full text-white hover:bg-neon-green/80 transition-colors">
                          <Camera size={16} />
                        </button>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-white">{user.displayName}</h3>
                        <p className="text-gray-400">@{user.username}</p>
                        <CyberButton size="sm" className="mt-2">
                          Cambiar Foto
                        </CyberButton>
                      </div>
                    </div>

                    {/* Form */}
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Nombre Completo
                        </label>
                        <input
                          type="text"
                          name="displayName"
                          value={formData.displayName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Posición
                        </label>
                        <select
                          name="position"
                          value={formData.position}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                        >
                          <option value="">Seleccionar posición</option>
                          <option value="Portero">Portero</option>
                          <option value="Defensor Central">Defensor Central</option>
                          <option value="Lateral Derecho">Lateral Derecho</option>
                          <option value="Lateral Izquierdo">Lateral Izquierdo</option>
                          <option value="Mediocampista Defensivo">Mediocampista Defensivo</option>
                          <option value="Mediocampista Central">Mediocampista Central</option>
                          <option value="Mediocampista Ofensivo">Mediocampista Ofensivo</option>
                          <option value="Extremo Derecho">Extremo Derecho</option>
                          <option value="Extremo Izquierdo">Extremo Izquierdo</option>
                          <option value="Delantero">Delantero</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Equipo Actual
                        </label>
                        <input
                          type="text"
                          name="team"
                          value={formData.team}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                          placeholder="Nombre de tu equipo"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Biografía
                      </label>
                      <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50 resize-none"
                        placeholder="Cuéntanos sobre ti y tu pasión por el fútbol..."
                      />
                    </div>

                    {/* Password Section */}
                    <div className="border-t border-white/10 pt-6">
                      <h3 className="text-lg font-medium text-white mb-4">Cambiar Contraseña</h3>
                      <div className="grid lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Contraseña Actual
                          </label>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              name="currentPassword"
                              value={formData.currentPassword}
                              onChange={handleChange}
                              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                            >
                              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nueva Contraseña
                          </label>
                          <input
                            type="password"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Confirmar Contraseña
                          </label>
                          <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-4">
                      <CyberButton variant="outline">
                        Cancelar
                      </CyberButton>
                      <CyberButton onClick={handleSave}>
                        Guardar Cambios
                      </CyberButton>
                    </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">Preferencias de Notificaciones</h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div>
                          <h3 className="text-white font-medium">Me gusta en publicaciones</h3>
                          <p className="text-gray-400 text-sm">Recibe notificaciones cuando alguien le dé me gusta a tus publicaciones</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.likes}
                            onChange={(e) => setNotifications(prev => ({ ...prev, likes: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div>
                          <h3 className="text-white font-medium">Comentarios</h3>
                          <p className="text-gray-400 text-sm">Notificaciones de nuevos comentarios en tus publicaciones</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.comments}
                            onChange={(e) => setNotifications(prev => ({ ...prev, comments: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div>
                          <h3 className="text-white font-medium">Nuevos seguidores</h3>
                          <p className="text-gray-400 text-sm">Cuando alguien comience a seguirte</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.follows}
                            onChange={(e) => setNotifications(prev => ({ ...prev, follows: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div>
                          <h3 className="text-white font-medium">Solicitudes de conexión</h3>
                          <p className="text-gray-400 text-sm">Notificaciones de nuevas solicitudes de amistad</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.friendRequests}
                            onChange={(e) => setNotifications(prev => ({ ...prev, friendRequests: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'privacy' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">Configuración de Privacidad</h2>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-white/5 rounded-xl">
                        <h3 className="text-white font-medium mb-2">Visibilidad del perfil</h3>
                        <p className="text-gray-400 text-sm mb-4">Controla quién puede ver tu perfil completo</p>
                        <select
                          value={privacy.profileVisibility}
                          onChange={(e) => setPrivacy(prev => ({ ...prev, profileVisibility: e.target.value }))}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                        >
                          <option value="public">Público</option>
                          <option value="friends">Solo amigos</option>
                          <option value="private">Privado</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div>
                          <h3 className="text-white font-medium">Mostrar email</h3>
                          <p className="text-gray-400 text-sm">Permitir que otros vean tu dirección de email</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={privacy.showEmail}
                            onChange={(e) => setPrivacy(prev => ({ ...prev, showEmail: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div>
                          <h3 className="text-white font-medium">Mostrar estadísticas</h3>
                          <p className="text-gray-400 text-sm">Mostrar número de seguidores, siguiendo y publicaciones</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={privacy.showStats}
                            onChange={(e) => setPrivacy(prev => ({ ...prev, showStats: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'appearance' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">Personalización Visual</h2>
                    
                    <div className="p-4 bg-white/5 rounded-xl">
                      <h3 className="text-white font-medium mb-4">Tema de colores</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div 
                          className={cn(
                            "p-4 rounded-xl border-2 cursor-pointer transition-all duration-300",
                            theme === 'cyber-green' 
                              ? "border-neon-green/50 bg-gradient-to-br from-neon-green/20 to-neon-blue/20" 
                              : "border-transparent hover:border-neon-green/30 hover:bg-gradient-to-br hover:from-neon-green/10 hover:to-neon-blue/10"
                          )}
                          onClick={() => setTheme('cyber-green')}
                        >
                          <div className="text-center">
                            <div className="w-8 h-8 bg-neon-green rounded-full mx-auto mb-2"></div>
                            <p className="text-white text-sm font-medium">Cyber Verde</p>
                            {theme === 'cyber-green' && <p className="text-neon-green text-xs">Actual</p>}
                          </div>
                        </div>
                        
                        <div 
                          className={cn(
                            "p-4 rounded-xl border-2 cursor-pointer transition-all duration-300",
                            theme === 'ocean-blue' 
                              ? "border-neon-blue/50 bg-gradient-to-br from-blue-500/20 to-purple-500/20" 
                              : "border-transparent hover:border-neon-blue/30 hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-500/10"
                          )}
                          onClick={() => setTheme('ocean-blue')}
                        >
                          <div className="text-center">
                            <div className="w-8 h-8 bg-neon-blue rounded-full mx-auto mb-2"></div>
                            <p className="text-white text-sm font-medium">Azul Océano</p>
                            {theme === 'ocean-blue' && <p className="text-neon-blue text-xs">Actual</p>}
                          </div>
                        </div>
                        
                        <div 
                          className={cn(
                            "p-4 rounded-xl border-2 cursor-pointer transition-all duration-300",
                            theme === 'fire-red' 
                              ? "border-red-500/50 bg-gradient-to-br from-red-500/20 to-orange-500/20" 
                              : "border-transparent hover:border-red-500/30 hover:bg-gradient-to-br hover:from-red-500/10 hover:to-orange-500/10"
                          )}
                          onClick={() => setTheme('fire-red')}
                        >
                          <div className="text-center">
                            <div className="w-8 h-8 bg-red-500 rounded-full mx-auto mb-2"></div>
                            <p className="text-white text-sm font-medium">Rojo Fuego</p>
                            {theme === 'fire-red' && <p className="text-red-500 text-xs">Actual</p>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'help' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">Centro de Ayuda</h2>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                        <h3 className="text-white font-medium">Preguntas Frecuentes</h3>
                        <p className="text-gray-400 text-sm">Encuentra respuestas a las preguntas más comunes</p>
                      </div>
                      
                      <div className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                        <h3 className="text-white font-medium">Contactar Soporte</h3>
                        <p className="text-gray-400 text-sm">¿Necesitas ayuda? Nuestro equipo está aquí para ti</p>
                      </div>
                      
                      <div className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                        <h3 className="text-white font-medium">Términos y Condiciones</h3>
                        <p className="text-gray-400 text-sm">Lee nuestros términos de uso</p>
                      </div>
                      
                      <div className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                        <h3 className="text-white font-medium">Política de Privacidad</h3>
                        <p className="text-gray-400 text-sm">Conoce cómo protegemos tu información</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-white/10 pt-6">
                      <div className="text-center text-gray-400">
                        <p className="text-sm">SOS-HABILIDOSO v1.0.0</p>
                        <p className="text-xs mt-1">© 2024 Todos los derechos reservados</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}