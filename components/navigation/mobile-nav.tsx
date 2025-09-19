'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  User, 
  Search, 
  Bell, 
  Users,
  Newspaper // Importar el icono de Newspaper
} from 'lucide-react';
import { useAuth } from '@/components/providers/providers';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Inicio', href: '/feed', icon: Home },
  { name: 'Buscar', href: '/search', icon: Search },
  { name: 'Habil News', href: '/habil-news', icon: Newspaper }, // Nueva entrada de navegación
  { name: 'Amigos', href: '/friends', icon: Users },
  { name: 'Notificaciones', href: '/notifications', icon: Bell },
  { name: 'Perfil', href: '/profile', icon: User },
];

export function MobileNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-card border-t border-neon-green/20 p-2 z-40 lg:hidden">
      <div className="flex justify-around">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-300',
                isActive 
                  ? 'text-neon-green' 
                  : 'text-gray-400 hover:text-white'
              )}
            >
              <item.icon size={20} />
              <span className="text-xs font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}