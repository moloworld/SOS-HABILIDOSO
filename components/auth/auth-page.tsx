'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
  });

  // Ensure next/image and the logo asset are resolved for use in this component.
  // We prefer to require them directly here so the component's JSX can place the logo
  // beside the SOS-HABILIDOSO title without changing top-level imports.
  let Image: any;
  let logo: any;
  try {
    // Synchronously require the modules so they are available for the JSX below.
    Image = require('next/image').default;
    logo = require('../../app/assets/logo.png');
  } catch (err) {
    // Fallbacks for test environments or where require can't resolve.
    // Using simple strings ensures JSX still renders a placeholder.
    Image = 'img';
    logo = '../../app/assets/logo.png';
  }

  const { login, register, user } = useAuth();
  const router = useRouter();

  // Redirect if already logged in

  // Header element for the auth page. Declared here so it can be included in the component's JSX later.
  const headerElement = (
    <div className="flex items-center mb-6">
      <Image src={logo} alt="SOS-HABILIDOSO Logo" width={80} height={80} className="mr-4" />
      <div>
        <h3 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-neon-green to-neon-blue bg-clip-text text-transparent">
          SOS-HABILIDOSO
        </h3>
        <p className="text-gray-400 text-lg">La red social del fútbol del futuro</p>
      </div>
    </div>
  );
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
        await register(formData);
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
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-neon-green to-neon-blue rounded-2xl flex items-center justify-center animate-glow">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <img src="/assets/logo.png" alt="SOS-HABILIDOSO Logo" className="w-20 h-20 mr-4" />
              <div>
                <h3 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-neon-green to-neon-blue bg-clip-text text-transparent">
                  SOS-HABILIDOSO
                </h3>
                <p className="text-gray-400 text-lg">La red social del fútbol del futuro</p>
              </div>
            </div>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Conecta con jugadores de todo el mundo, comparte tus mejores jugadas 
              y descubre nuevos talentos en la plataforma más avanzada del fútbol.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass-card p-4 space-y-2">
              <Users className="text-neon-green" size={32} />
              <h3 className="text-white font-semibold">Comunidad Global</h3>
              <p className="text-gray-400 text-sm">Miles de jugadores conectados</p>
            </div>
            
            <div className="glass-card p-4 space-y-2">
              <Trophy className="text-neon-blue" size={32} />
              <h3 className="text-white font-semibold">Highlights</h3>
              <p className="text-gray-400 text-sm">Comparte tus mejores momentos</p>
            </div>
            
            <div className="glass-card p-4 space-y-2">
              <Zap className="text-neon-green" size={32} />
              <h3 className="text-white font-semibold">Tiempo Real</h3>
              <p className="text-gray-400 text-sm">Actualizaciones instantáneas</p>
            </div>
            
            <div className="glass-card p-4 space-y-2">
              <Star className="text-neon-blue" size={32} />
              <h3 className="text-white font-semibold">Descubrimiento</h3>
              <p className="text-gray-400 text-sm">Encuentra nuevos talentos</p>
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
                ? 'Inicia sesión para continuar tu aventura futbolística' 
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
                    Posición
                  </label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    placeholder="Delantero"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Equipo
                  </label>
                  <input
                    type="text"
                    name="team"
                    value={formData.team}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    placeholder="Tu equipo"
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