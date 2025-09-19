'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { CyberButton } from '@/components/ui/cyber-button';
import { Image as ImageIcon, Play, Heart, MessageCircle, Share, Filter, Grid, List } from 'lucide-react';

interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  caption: string;
  likes: number;
  comments: number;
  createdAt: string;
  tags: string[];
  category: 'football' | 'general_sport' | 'culture' | 'music' | 'dance' | 'education' | 'other'; // Añadido
}

// Mock gallery data
const mockGalleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'image',
    url: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Entrenamiento matutino con el equipo 💪⚽',
    likes: 156,
    comments: 23,
    createdAt: '2024-01-15T10:30:00Z',
    tags: ['entrenamiento', 'equipo', 'mañana'],
    category: 'football', // Añadido
  },
  {
    id: '2',
    type: 'video',
    url: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=800',
    thumbnail: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=400',
    caption: 'Golazo desde fuera del área! 🚀⚽',
    likes: 289,
    comments: 45,
    createdAt: '2024-01-14T16:45:00Z',
    tags: ['gol', 'highlight', 'partido'],
    category: 'football', // Añadido
  },
  {
    id: '3',
    type: 'image',
    url: 'https://images.pexels.com/photos/1618269/pexels-photo-1618269.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Celebrando la victoria con los compañeros 🎉',
    likes: 198,
    comments: 34,
    createdAt: '2024-01-13T20:15:00Z',
    tags: ['victoria', 'celebración', 'equipo'],
    category: 'football', // Añadido
  },
  {
    id: '4',
    type: 'image',
    url: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Técnica de tiro libre perfecta ⚽✨',
    likes: 167,
    comments: 28,
    createdAt: '2024-01-12T14:20:00Z',
    tags: ['técnica', 'tiro libre', 'práctica'],
    category: 'football', // Añadido
  },
  {
    id: '5',
    type: 'video',
    url: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800',
    thumbnail: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400',
    caption: 'Jugada ensayada que terminó en gol 🎯',
    likes: 234,
    comments: 41,
    createdAt: '2024-01-11T18:30:00Z',
    tags: ['jugada', 'gol', 'táctica'],
    category: 'football', // Añadido
  },
  {
    id: '6',
    type: 'image',
    url: 'https://images.pexels.com/photos/1618269/pexels-photo-1618269.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Momento de concentración antes del partido 🧘‍♂️',
    likes: 145,
    comments: 19,
    createdAt: '2024-01-10T15:45:00Z',
    tags: ['concentración', 'preparación', 'mental'],
    category: 'football', // Añadido
  },
  {
    id: '7',
    type: 'image',
    url: 'https://images.pexels.com/photos/1080882/pexels-photo-1080882.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Explorando el arte callejero en la ciudad. ¡Mucha creatividad!',
    likes: 80,
    comments: 15,
    createdAt: '2024-01-09T11:00:00Z',
    tags: ['arte', 'cultura', 'calle'],
    category: 'culture', // Nueva categoría
  },
  {
    id: '8',
    type: 'video',
    url: 'https://images.pexels.com/photos/167491/pexels-photo-167491.jpeg?auto=compress&cs=tinysrgb&w=800',
    thumbnail: 'https://images.pexels.com/photos/167491/pexels-photo-167491.jpeg?auto=compress&cs=tinysrgb&w=400',
    caption: 'Sesión de baile contemporáneo. La expresión a través del movimiento.',
    likes: 120,
    comments: 25,
    createdAt: '2024-01-08T19:00:00Z',
    tags: ['baile', 'arte', 'expresión'],
    category: 'dance', // Nueva categoría
  },
];

export default function GalleryPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(mockGalleryItems);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const filteredItems = galleryItems.filter(item => {
    if (filter === 'images') return item.type === 'image';
    if (filter === 'videos') return item.type === 'video';
    return true;
  });

  const handleLike = (itemId: string) => {
    setGalleryItems(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, likes: item.likes + 1 } : item
      )
    );
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      
      <main className="lg:ml-64 pb-20 lg:pb-0">
        <div className="max-w-6xl mx-auto p-4 space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
                  <ImageIcon className="text-neon-green" />
                  <span>Mi Galería</span>
                </h1>
                <p className="text-gray-400">Todos tus momentos futbolísticos en un solo lugar</p>
              </div>
              <CyberButton className="flex items-center space-x-2">
                  <ImageIcon size={16} />
                  <span>Subir Contenido</span>
                </CyberButton>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-green">{galleryItems.length}</div>
                <div className="text-sm text-gray-400">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-blue">
                  {galleryItems.filter(i => i.type === 'image').length}
                </div>
                <div className="text-sm text-gray-400">Fotos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">
                  {galleryItems.filter(i => i.type === 'video').length}
                </div>
                <div className="text-sm text-gray-400">Videos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">
                  {galleryItems.reduce((sum, item) => sum + item.likes, 0)}
                </div>
                <div className="text-sm text-gray-400">Me gusta</div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="text-gray-400" size={16} />
                {[
                  { key: 'all', label: 'Todo' },
                  { key: 'images', label: 'Fotos' },
                  { key: 'videos', label: 'Videos' },
                ].map((filterOption) => (
                  <button
                    key={filterOption.key}
                    onClick={() => setFilter(filterOption.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      filter === filterOption.key
                        ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {filterOption.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid' ? 'bg-neon-green/20 text-neon-green' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list' ? 'bg-neon-green/20 text-neon-green' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Gallery Content */}
          {filteredItems.length === 0 ? (
            <div className="glass-card p-8 text-center">
              <ImageIcon className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-semibold text-white mb-2">No hay contenido</h3>
              <p className="text-gray-400 mb-4">Sube tus primeras fotos y videos futbolísticos</p>
              <CyberButton>Subir Contenido</CyberButton>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="football-card overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="relative aspect-square">
                    <img
                      src={item.thumbnail || item.url}
                      alt={item.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {item.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Play className="text-white" size={32} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="flex items-center justify-between text-white text-sm">
                          <div className="flex items-center space-x-2">
                            <Heart size={14} />
                            <span>{item.likes}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MessageCircle size={14} />
                            <span>{item.comments}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((item) => (
                <div key={item.id} className="football-card p-4">
                  <div className="flex items-start space-x-4">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <img
                        src={item.thumbnail || item.url}
                        alt={item.caption}
                        className="w-full h-full object-cover rounded-lg"
                      />
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg">
                          <Play className="text-white" size={20} />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <p className="text-white font-medium mb-2">{item.caption}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mb-2">
                        <span>{new Date(item.createdAt).toLocaleDateString('es-ES')}</span>
                        <span className="flex items-center space-x-1">
                          <Heart size={14} />
                          <span>{item.likes}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MessageCircle size={14} />
                          <span>{item.comments}</span>
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-neon-green/20 text-neon-green text-xs rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleLike(item.id)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <Heart className="text-red-400" size={18} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <Share className="text-gray-400" size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <MobileNav />

      {/* Modal for selected item */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="relative">
              <img
                src={selectedItem.url}
                alt={selectedItem.caption}
                className="w-full h-auto max-h-[60vh] object-contain"
              />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 rounded-lg text-white hover:bg-black/70 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <p className="text-white font-medium mb-4">{selectedItem.caption}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-gray-400">
                  <span className="flex items-center space-x-1">
                    <Heart size={16} />
                    <span>{selectedItem.likes}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MessageCircle size={16} />
                    <span>{selectedItem.comments}</span>
                  </span>
                  <span>{new Date(selectedItem.createdAt).toLocaleDateString('es-ES')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CyberButton size="sm" onClick={() => handleLike(selectedItem.id)}>
                    <Heart size={16} />
                  </CyberButton>
                  <CyberButton size="sm" variant="outline">
                    <Share size={16} />
                  </CyberButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}