'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { PostCard } from '@/components/ui/post-card';
import { CyberButton } from '@/components/ui/cyber-button';
import { Plus, TrendingUp } from 'lucide-react';
import { Post } from '@/types/user';
import { NewPostDialog } from '@/components/ui/new-post-dialog'; // Importar el nuevo componente
import { Toaster } from 'sonner'; // Importar Toaster para notificaciones

// Mock data for posts
const mockPosts: Post[] = [
  {
    id: '1',
    userId: '2',
    user: {
      id: '2',
      email: 'maria@example.com',
      username: 'maria_skills',
      displayName: 'María González',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Mediocampista',
      team: 'Las Águilas FC',
      followers: 892,
      following: 234,
      posts: 56,
      createdAt: '2024-01-15T10:30:00Z',
    },
    content: '¡Increíble entrenamiento hoy! Trabajamos nuevas jugadas para el próximo partido. El equipo está más unido que nunca 💪⚽',
    images: [
      'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1618269/pexels-photo-1618269.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    type: 'image',
    category: 'football',
    likes: 156,
    celebrations: 89,
    golazos: 23,
    comments: [
      {
        id: '1',
        userId: '3',
        user: {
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
        content: '¡Excelente actitud! El trabajo en equipo siempre da frutos.',
        likes: 12,
        createdAt: '2024-01-15T11:00:00Z',
      }
    ],
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    userId: '3',
    user: {
      id: '3',
      email: 'carlos@example.com',
      username: 'carlos_gk',
      displayName: 'Carlos Mendoza',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Portero',
      team: 'Defensores United',
      followers: 654,
      following: 187,
      posts: 78,
      createdAt: '2024-01-10T14:20:00Z',
    },
    content: 'Análisis táctico del último partido. Es increíble cómo una buena comunicación puede cambiar completamente el resultado de un juego.',
    type: 'text',
    category: 'football',
    likes: 89,
    celebrations: 45,
    golazos: 67,
    comments: [],
    createdAt: '2024-01-14T16:45:00Z',
  },
  {
    id: '3',
    userId: '4',
    user: {
      id: '4',
      email: 'ana@example.com',
      username: 'ana_striker',
      displayName: 'Ana Rodríguez',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Delantera',
      team: 'Tigres Femenino',
      followers: 1203,
      following: 456,
      posts: 112,
      createdAt: '2024-01-05T09:15:00Z',
    },
    content: '¡HAT-TRICK en el partido de hoy! Tres goles que nos acercan más al campeonato 🔥⚽⚽⚽',
    images: [
      'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    type: 'highlight',
    category: 'football',
    likes: 334,
    celebrations: 198,
    golazos: 156,
    comments: [
      {
        id: '2',
        userId: '2',
        user: {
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
        content: '¡Qué golazo! Felicidades por el hat-trick 🎉',
        likes: 8,
        createdAt: '2024-01-14T17:30:00Z',
      }
    ],
    createdAt: '2024-01-14T17:00:00Z',
  },
  {
    id: '4',
    userId: '5',
    user: {
      id: '5',
      email: 'luis@example.com',
      username: 'luis_defense',
      displayName: 'Luis Ramírez',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Defensor Central',
      team: 'Sporting Club',
      followers: 445,
      following: 123,
      posts: 34,
      createdAt: '2024-01-20T08:45:00Z',
    },
    content: 'Gran victoria defensiva hoy. ¡Mantuvimos la portería a cero! Orgulloso del equipo.',
    images: [
      'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    type: 'image',
    category: 'football',
    likes: 75,
    celebrations: 30,
    golazos: 5,
    comments: [],
    createdAt: '2024-01-20T18:00:00Z',
  },
  {
    id: '5',
    userId: '2',
    user: {
      id: '2',
      email: 'maria@example.com',
      username: 'maria_skills',
      displayName: 'María González',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Mediocampista',
      team: 'Las Águilas FC',
      followers: 892,
      following: 234,
      posts: 56,
      createdAt: '2024-01-15T10:30:00Z',
    },
    content: 'Probando nuevos regates en el entrenamiento. ¡La práctica hace al maestro! ⚽✨',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4', // Ejemplo de video
    type: 'video',
    category: 'football',
    likes: 120,
    celebrations: 60,
    golazos: 10,
    comments: [],
    createdAt: '2024-01-18T12:00:00Z',
  },
  {
    id: '6',
    userId: '4',
    user: {
      id: '4',
      email: 'ana@example.com',
      username: 'ana_striker',
      displayName: 'Ana Rodríguez',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Delantera',
      team: 'Tigres Femenino',
      followers: 1203,
      following: 456,
      posts: 112,
      createdAt: '2024-01-05T09:15:00Z',
    },
    content: 'Un día de relax antes del gran partido. ¡Recargando energías! ☀️',
    images: [
      'https://images.pexels.com/photos/1618269/pexels-photo-1618269.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    type: 'image',
    category: 'football', // Cambiado a football para el feed principal
    likes: 90,
    celebrations: 20,
    golazos: 2,
    comments: [],
    createdAt: '2024-01-22T10:00:00Z',
  },
];

export default function FeedPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isNewPostDialogOpen, setIsNewPostDialogOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>(mockPosts); // Usar estado para las publicaciones

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const handlePostCreated = (newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts]); // Añadir la nueva publicación al inicio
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
                  <TrendingUp className="text-neon-green" />
                  <span>Feed Principal</span>
                </h1>
                <p className="text-gray-400">Descubre las últimas novedades de tu comunidad futbolística</p>
              </div>
              <CyberButton 
                className="flex items-center space-x-2"
                onClick={() => setIsNewPostDialogOpen(true)} // Abre el diálogo
              >
                <Plus size={18} />
                <span>Nueva Publicación</span>
              </CyberButton>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-green">{user.followers}</div>
                <div className="text-sm text-gray-400">Seguidores</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-blue">{user.following}</div>
                <div className="text-sm text-gray-400">Siguiendo</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{user.posts}</div>
                <div className="text-sm text-gray-400">Publicaciones</div>
              </div>
            </div>
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => ( // Renderizar las publicaciones del estado
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center">
            <CyberButton variant="outline" size="lg">
              Cargar más publicaciones
            </CyberButton>
          </div>
        </div>
      </main>

      <MobileNav />
      <NewPostDialog 
        isOpen={isNewPostDialogOpen} 
        onClose={() => setIsNewPostDialogOpen(false)} 
        onPostCreated={handlePostCreated}
      />
      <Toaster richColors /> {/* Añadir el Toaster para las notificaciones */}
    </div>
  );
}