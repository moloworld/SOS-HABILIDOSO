'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import logo from '../../app/assets/logo.png'; // Importar el logo directamente
import { useAuth } from '@/components/providers/providers';
import { CyberButton } from '@/components/ui/cyber-button';
import { Zap, Users, Trophy, Star } from 'lucide-react';

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    displayName: '',
    position: '',
    team: '',
    interests: '', // Nuevo campo para intereses
  });

  const { login, register, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  // Redirect if already logged in
  if (user) {
    router.push('/feed');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        const interestsArray = formData.interests.split(',').map(interest => interest.trim()).filter(interest => interest !== '');
        await register({ ...formData, interests: interestsArray });
      }
      router.push('/feed');
    } catch (error) {
      console.error('Authentication error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Hero */}
        <div className="space-y-8">
          <div className="space-y-4">
            {/* Contenedor para el logo y el título, centrado */}
            <div className="flex flex-col items-center justify-center mb-4">
              <img 
                src={logo.src}
                alt="SOS-HABILIDOSO Logo" 
                width={200} // Aumentado el tamaño del logo
                height={200} // Aumentado el tamaño del logo
                className="mb-4" 
              />
              <h1 className="text-6xl font-bold text-neon-green font-hastro">HABILIDO-SOS</h1> {/* Aumentado el tamaño del texto */}
            </div>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Conecta con personas de todo el mundo, comparte tus pasiones 
              y descubre nuevos talentos en la plataforma más avanzada para entusiastas.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass-card p-4 space-y-2">
              <Users className="text-neon-green" size={32} />
              <h3 className="text-white font-semibold">Comunidad Global</h3>
              <p className="text-gray-400 text-sm">Miles de personas conectadas</p>
            </div>
            
            <div className="glass-card p-4 space-y-2">
              <Trophy className="text-neon-blue" size={32} />
              <h3 className="text-white font-semibold">Momentos Destacados</h3>
              <p className="text-gray-400 text-sm">Comparte tus mejores experiencias</p>
            </div>
            
            <div className="glass-card p-4 space-y-2">
              <Zap className="text-neon-green" size={32} />
              <h3 className="text-white font-semibold">Tiempo Real</h3>
              <p className="text-gray-400 text-sm">Actualizaciones instantáneas</p>
            </div>
            
            <div className="glass-card p-4 space-y-2">
              <Star className="text-neon-blue" size={32} />
              <h3 className="text-white font-semibold">Descubrimiento</h3>
              <p className="text-gray-400 text-sm">Encuentra nuevas pasiones</p>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="glass-card p-8 space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold text-white">
              {isLogin ? 'Bienvenido de vuelta' : 'Únete a la comunidad'}
            </h2>
            <p className="text-gray-400">
              {isLogin 
                ? 'Inicia sesión para continuar tu aventura' 
                : 'Crea tu perfil y comienza a conectar'
              }
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre de usuario
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    placeholder="tu_usuario"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    name="displayName"
                    value={formData.displayName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    placeholder="Tu nombre completo"
                    required
                  />
                </div>
              </>
            )}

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
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                placeholder="••••••••"
                required
              />
            </div>

            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Posición (Opcional)
                  </label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    placeholder="Ej: Delantero, Bailarín, Músico"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Equipo/Grupo (Opcional)
                  </label>
                  <input
                    type="text"
                    name="team"
                    value={formData.team}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    placeholder="Ej: Los Habilidosos FC, Banda Sonora"
                  />
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Intereses (separados por comas)
                  </label>
                  <input
                    type="text"
                    name="interests"
                    value={formData.interests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    placeholder="Ej: fútbol, música electrónica, arte digital, baile urbano"
                  />
                </div>
              </div>
            )}

            <CyberButton
              type="submit"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading 
                ? 'Procesando...' 
                : isLogin 
                  ? 'Iniciar Sesión' 
                  : 'Crear Cuenta'
              }
            </CyberButton>
          </form>

          <div className="text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-neon-green hover:text-neon-blue transition-colors"
            >
              {isLogin 
                ? '¿No tienes cuenta? Regístrate' 
                : '¿Ya tienes cuenta? Inicia sesión'
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}