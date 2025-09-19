'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { PostCard } from '@/components/ui/post-card';
import { CyberButton } from '@/components/ui/cyber-button';
import { Newspaper, Filter, Football, Music, BookOpen, Palette, GraduationCap, HeartHandshake, Plus } from 'lucide-react';
import { Post } from '@/types/user';
import { NewPostDialog } from '@/components/ui/new-post-dialog';
import { Toaster } from 'sonner';

// Mock data for posts (similar to feed, but can be expanded for news)
const mockNewsPosts: Post[] = [
  {
    id: 'news-1',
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
    content: '¡El fútbol femenino sigue rompiendo barreras! Gran victoria de la selección en el último amistoso. ¡El futuro es brillante! #FutbolFemenino #Deporte',
    images: [
      'https://images.pexels.com/photos/159360/pexels-photo-159360.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    type: 'image',
    category: 'football',
    likes: 210,
    celebrations: 120,
    golazos: 30,
    comments: [],
    createdAt: '2024-05-10T09:00:00Z',
  },
  {
    id: 'news-2',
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
    content: 'Descubriendo la historia detrás de la música clásica. Cada pieza es un viaje en el tiempo. ¿Cuál es su compositor favorito? #Cultura #MúsicaClásica',
    images: [
      'https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    type: 'image',
    category: 'music',
    likes: 95,
    celebrations: 40,
    golazos: 5,
    comments: [],
    createdAt: '2024-05-09T14:30:00Z',
  },
  {
    id: 'news-3',
    userId: '1',
    user: {
      id: '1',
      email: 'user@example.com',
      username: 'usuario_habilidoso',
      displayName: 'Usuario Habilidoso',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      position: 'Bailarín',
      team: 'Ritmo Urbano Crew',
      followers: 1250,
      following: 340,
      posts: 89,
      createdAt: '2024-01-01T08:00:00Z',
    },
    content: 'La importancia de la educación financiera desde temprana edad. ¡Invertir en conocimiento siempre rinde frutos! #Educacion #Finanzas',
    type: 'text',
    category: 'education',
    likes: 180,
    celebrations: 70,
    golazos: 10,
    comments: [],
    createdAt: '2024-05-08T11:00:00Z',
  },
  {
    id: 'news-4',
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
    content: 'El impacto del deporte en la salud mental. ¡Mover el cuerpo es clave para una mente sana! #DeporteGeneral #SaludMental',
    images: [
      'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    type: 'image',
    category: 'general_sport',
    likes: 250,
    celebrations: 100,
    golazos: 20,
    comments: [],
    createdAt: '2024-05-07T16:00:00Z',
  },
  {
    id: 'news-5',
    userId: '5',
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
    },
    content: 'Explorando las danzas folclóricas de mi región. ¡Una tradición llena de color y ritmo! #Cultura #Baile',
    images: [
      'https://images.pexels.com/photos/1080882/pexels-photo-1080882.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    type: 'image',
    category: 'dance',
    likes: 110,
    celebrations: 50,
    golazos: 8,
    comments: [],
    createdAt: '2024-05-06T13:00:00Z',
  },
];

export default function HabilNewsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isNewPostDialogOpen, setIsNewPostDialogOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>(mockNewsPosts);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const handlePostCreated = (newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  const filteredPosts = posts.filter(post => {
    if (filter === 'all') return true;
    return post.category === filter;
  });

  const categories = [
    { key: 'all', label: 'Todas', icon: Newspaper },
    { key: 'football', label: 'Fútbol', icon: Football },
    { key: 'general_sport', label: 'Deporte General', icon: HeartHandshake },
    { key: 'culture', label: 'Cultura', icon: BookOpen },
    { key: 'music', label: 'Música', icon: Music },
    { key: 'dance', label: 'Baile', icon: Palette },
    { key: 'education', label: 'Educación', icon: GraduationCap },
    { key: 'other', label: 'Otro', icon: Plus },
  ];

  return (
    <div className="min-h-screen">
      <Sidebar />
      
      <main className="lg:ml-64 pb-20 lg:pb-0">
        <div className="max-w-4xl mx-auto p-4 space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
                  <Newspaper className="text-neon-green" />
                  <span>Habil News</span>
                </h1>
                <p className="text-gray-400">Mantente informado con las últimas noticias y tendencias</p>
              </div>
              <CyberButton 
                className="flex items-center space-x-2"
                onClick={() => setIsNewPostDialogOpen(true)}
              >
                <Plus size={18} />
                <span>Nueva Noticia</span>
              </CyberButton>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-2 flex-wrap">
              <Filter className="text-gray-400 mr-2" size={16} />
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setFilter(cat.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                    filter === cat.key
                      ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  <cat.icon size={16} />
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* News Feed */}
          <div className="space-y-6">
            {filteredPosts.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <Newspaper className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-white mb-2">No hay noticias en esta categoría</h3>
                <p className="text-gray-400">Intenta seleccionar otra categoría o crea una nueva noticia.</p>
              </div>
            ) : (
              filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </div>

          {/* Load More */}
          <div className="text-center">
            <CyberButton variant="outline" size="lg">
              Cargar más noticias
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