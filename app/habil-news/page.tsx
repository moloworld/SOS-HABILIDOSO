'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { PostCard } from '@/components/ui/post-card';
import { CyberButton } from '@/components/ui/cyber-button';
import { Plus, Newspaper } from 'lucide-react'; // Usar Newspaper para Habil News
import { Post } from '@/types/user';
import { NewPostDialog } from '@/components/ui/new-post-dialog';
import { Toaster } from 'sonner';

// Mock data for Habil News posts (diverse categories)
const mockHabilNewsPosts: Post[] = [
  {
    id: 'hn1',
    userId: '6',
    user: {
      id: '6',
      email: 'sofia@example.com',
      username: 'sofia_art',
      displayName: 'Sofía Arteaga',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Artista Digital',
      team: 'Creative Minds',
      followers: 500,
      following: 150,
      posts: 30,
      createdAt: '2024-02-01T09:00:00Z',
    },
    content: 'Explorando las nuevas tendencias en arte digital y cómo la IA está transformando el proceso creativo. ¡El futuro es ahora! ✨',
    images: [
      'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    type: 'image',
    category: 'culture',
    likes: 85,
    celebrations: 15,
    golazos: 5,
    comments: [],
    createdAt: '2024-05-10T11:00:00Z',
  },
  {
    id: 'hn2',
    userId: '7',
    user: {
      id: '7',
      email: 'david@example.com',
      username: 'david_beats',
      displayName: 'David Ritmo',
      avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Productor Musical',
      team: 'Sound Waves Studio',
      followers: 720,
      following: 210,
      posts: 45,
      createdAt: '2024-01-20T14:00:00Z',
    },
    content: 'Mi nuevo track de música electrónica ya está disponible en todas las plataformas. ¡Espero que les guste el ritmo! 🎧🎶',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4', // Ejemplo de video
    type: 'video',
    category: 'music',
    likes: 120,
    celebrations: 30,
    golazos: 10,
    comments: [
      {
        id: 'c1',
        userId: '6',
        user: {
          id: '6',
          username: 'sofia_art',
          displayName: 'Sofía Arteaga',
          avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
          email: '', followers: 0, following: 0, posts: 0, createdAt: '',
        },
        content: '¡Me encanta! El beat es increíble, perfecto para concentrarse.',
        likes: 5,
        createdAt: '2024-05-09T15:30:00Z',
      }
    ],
    createdAt: '2024-05-09T15:00:00Z',
  },
  {
    id: 'hn3',
    userId: '8',
    user: {
      id: '8',
      email: 'elena@example.com',
      username: 'elena_dance',
      displayName: 'Elena Movimiento',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Bailarina Urbana',
      team: 'Street Flow Crew',
      followers: 980,
      following: 280,
      posts: 60,
      createdAt: '2024-01-10T11:00:00Z',
    },
    content: 'Clase de hip-hop de hoy. ¡La energía fue brutal! Siempre es un placer compartir mi pasión por el baile. 💃🕺',
    images: [
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    type: 'image',
    category: 'dance',
    likes: 180,
    celebrations: 40,
    golazos: 8,
    comments: [],
    createdAt: '2024-05-08T18:00:00Z',
  },
  {
    id: 'hn4',
    userId: '9',
    user: {
      id: '9',
      email: 'pedro@example.com',
      username: 'pedro_tech',
      displayName: 'Pedro Innova',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Desarrollador Web',
      team: 'Code Masters',
      followers: 1100,
      following: 300,
      posts: 70,
      createdAt: '2024-01-01T08:00:00Z',
    },
    content: 'Artículo nuevo sobre las últimas novedades en desarrollo frontend con React y Next.js. ¡No se lo pierdan! 💻📚',
    type: 'text',
    category: 'education',
    likes: 95,
    celebrations: 20,
    golazos: 3,
    comments: [],
    createdAt: '2024-05-07T09:30:00Z',
  },
  {
    id: 'hn5',
    userId: '10',
    user: {
      id: '10',
      email: 'laura@example.com',
      username: 'laura_foodie',
      displayName: 'Laura Sabor',
      avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Chef / Blogger Culinario',
      team: 'Gourmet Explorers',
      followers: 600,
      following: 180,
      posts: 35,
      createdAt: '2024-02-15T10:00:00Z',
    },
    content: 'Receta de mi paella vegana especial. ¡Deliciosa y saludable! ¿Quién se anima a probarla? 🥘🌿',
    images: [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    type: 'image',
    category: 'other', // Categoría general para otros intereses
    likes: 110,
    celebrations: 25,
    golazos: 7,
    comments: [],
    createdAt: '2024-05-06T13:00:00Z',
  },
];

export default function HabilNewsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isNewPostDialogOpen, setIsNewPostDialogOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>(mockHabilNewsPosts);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const handlePostCreated = (newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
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
                  <Newspaper className="text-neon-blue" />
                  <span>Habil News</span>
                </h1>
                <p className="text-gray-400">Noticias rápidas y contenido dinámico de todas las habilidades</p>
              </div>
              <CyberButton 
                className="flex items-center space-x-2"
                onClick={() => setIsNewPostDialogOpen(true)}
              >
                <Plus size={18} />
                <span>Nueva Publicación</span>
              </CyberButton>
            </div>

            {/* Quick Stats (can be adapted for Habil News if needed) */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-green">{posts.length}</div>
                <div className="text-sm text-gray-400">Publicaciones</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-blue">
                  {posts.filter(p => p.category === 'music').length}
                </div>
                <div className="text-sm text-gray-400">Música</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">
                  {posts.filter(p => p.category === 'dance').length}
                </div>
                <div className="text-sm text-gray-400">Baile</div>
              </div>
            </div>
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => (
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
      <Toaster richColors />
    </div>
  );
}