'use client';

import Link from 'next/link';
import Image from 'next/image'; // Importar el componente Image
import { usePathname } from 'next/navigation';
import { 
  Home, 
  User, 
  Search, 
  Bell, 
  Image as ImageIcon,
  Users,
  Settings,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/components/providers/providers';
import { cn } from '@/lib/utils';
import logo from '../../app/assets/logo.png'; // Importar el logo

const navigation = [
  { name: 'Inicio', href: '/feed', icon: Home },
  { name: 'Perfil', href: '/profile', icon: User },
  { name: 'Buscar', href: '/search', icon: Search },
  { name: 'Notificaciones', href: '/notifications', icon: Bell },
  { name: 'Galería', href: '/gallery', icon: ImageIcon },
  { name: 'Amigos', href: '/friends', icon: Users },
  { name: 'Configuración', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="fixed left-0 top-0 h-screen w-64 glass-card border-r border-neon-green/20 p-6 z-40">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="mb-8">
          <Link href="/feed" className="flex items-center space-x-3 group"> {/* Añadir 'group' para el hover */}
            <div className="w-10 h-10 bg-gradient-to-r from-neon-green to-neon-blue rounded-lg flex items-center justify-center overflow-hidden">
              <Image
                src={logo}
                alt="SOS-HABILIDOSO Logo"
                width={40}
                height={40}
                className="group-hover:scale-110 group-hover:shadow-neon-green transition-all duration-300" // Efecto hover
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-neon-green font-hastro">HABILIDO-SOS</h1>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300',
                  isActive 
                    ? 'bg-neon-green/20 text-neon-green border border-neon-green/30 shadow-neon-green' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                )}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={user.avatar}
              alt={user.displayName}
              className="w-10 h-10 rounded-full ring-2 ring-neon-green/50"
            />
            <div className="flex-1">
              <p className="text-white font-medium truncate">{user.displayName}</p>
              <p className="text-gray-400 text-sm">@{user.username}</p>
            </div>
          </div>
          
          <button
            onClick={logout}
            className="flex items-center space-x-3 px-4 py-2 text-gray-400 hover:text-red-400 transition-colors w-full"
          >
            <LogOut size={18} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </div>
  );
}