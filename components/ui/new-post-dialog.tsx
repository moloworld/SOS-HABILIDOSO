'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { CyberButton } from '@/components/ui/cyber-button';
import { 
  Image as ImageIcon, 
  Video, 
  MessageSquare, 
  Lightbulb, 
  Plus, 
  Football, 
  Music, 
  BookOpen, 
  Palette, 
  GraduationCap, 
  HeartHandshake,
  ChevronDown, // ¡Importación faltante!
  X // ¡Importación faltante!
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/providers/providers';
import { toast } from 'sonner';
import { Post } from '@/types/user';

interface NewPostDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated: (newPost: Post) => void;
}

export function NewPostDialog({ isOpen, onClose, onPostCreated }: NewPostDialogProps) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [postType, setPostType] = useState<'text' | 'image' | 'video' | 'highlight'>('text');
  const [category, setCategory] = useState<Post['category']>('football'); // Nuevo estado para la categoría
  const [isLoading, setIsLoading] = useState(false);

  const handleAddImageUrl = () => {
    setImageUrls([...imageUrls, '']);
  };

  const handleImageUrlChange = (index: number, value: string) => {
    const newImageUrls = [...imageUrls];
    newImageUrls[index] = value;
    setImageUrls(newImageUrls);
  };

  const handleRemoveImageUrl = (index: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!user) {
      toast.error('Debes iniciar sesión para crear una publicación.');
      return;
    }
    if (!content.trim() && imageUrls.every(url => !url.trim()) && !videoUrl.trim()) {
      toast.error('La publicación no puede estar vacía.');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call to create a post
      const newPost: Post = {
        id: Date.now().toString(),
        userId: user.id,
        user: user,
        content: content.trim(),
        images: imageUrls.filter(url => url.trim()),
        video: videoUrl.trim() || undefined,
        type: postType,
        category: category, // Asignar la categoría seleccionada
        likes: 0,
        celebrations: 0,
        golazos: 0,
        comments: [],
        createdAt: new Date().toISOString(),
      };

      onPostCreated(newPost);
      toast.success('Publicación creada con éxito!');
      
      // Reset form
      setContent('');
      setImageUrls([]);
      setVideoUrl('');
      setPostType('text');
      setCategory('football'); // Resetear categoría
      onClose();
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Error al crear la publicación.');
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    { value: 'football', label: 'Fútbol', icon: Football },
    { value: 'general_sport', label: 'Deporte General', icon: HeartHandshake },
    { value: 'culture', label: 'Cultura', icon: BookOpen },
    { value: 'music', label: 'Música', icon: Music },
    { value: 'dance', label: 'Baile', icon: Palette },
    { value: 'education', label: 'Educación', icon: GraduationCap },
    { value: 'other', label: 'Otro', icon: Plus },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] glass-card border-neon-green/20">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center space-x-2">
            <Plus size={20} className="text-neon-green" />
            <span>Crear Nueva Publicación</span>
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Comparte tus pensamientos, fotos o videos con la comunidad.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          {/* Post Type Selection */}
          <div className="flex space-x-2 mb-4">
            <button
              onClick={() => setPostType('text')}
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
                postType === 'text' ? 'bg-neon-green/20 text-neon-green border border-neon-green/50' : 'bg-white/10 text-gray-300 hover:bg-white/20'
              )}
            >
              <MessageSquare size={16} />
              <span>Estado</span>
            </button>
            <button
              onClick={() => setPostType('image')}
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
                postType === 'image' ? 'bg-neon-green/20 text-neon-green border border-neon-green/50' : 'bg-white/10 text-gray-300 hover:bg-white/20'
              )}
            >
              <ImageIcon size={16} />
              <span>Imagen</span>
            </button>
            <button
              onClick={() => setPostType('video')}
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
                postType === 'video' ? 'bg-neon-green/20 text-neon-green border border-neon-green/50' : 'bg-white/10 text-gray-300 hover:bg-white/20'
              )}
            >
              <Video size={16} />
              <span>Video</span>
            </button>
            <button
              onClick={() => setPostType('highlight')}
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
                postType === 'highlight' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' : 'bg-white/10 text-gray-300 hover:bg-white/20'
              )}
            >
              <Lightbulb size={16} />
              <span>Highlight</span>
            </button>
          </div>

          {/* Category Selection */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
              Categoría
            </label>
            <div className="relative">
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Post['category'])}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 appearance-none pr-10"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
            </div>
          </div>

          {/* Content Textarea */}
          <Textarea
            placeholder="¿Qué tienes en mente, Habilidoso?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[100px] bg-white/10 border-white/20 text-white placeholder-gray-400 focus:ring-neon-green/50"
          />

          {/* Image URL Inputs */}
          {(postType === 'image' || postType === 'highlight') && (
            <div className="space-y-2">
              {imageUrls.map((url, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    placeholder={`URL de la imagen ${index + 1}`}
                    value={url}
                    onChange={(e) => handleImageUrlChange(index, e.target.value)}
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                  />
                  <CyberButton variant="outline" size="sm" onClick={() => handleRemoveImageUrl(index)}>
                    <X size={16} />
                  </CyberButton>
                </div>
              ))}
              <CyberButton variant="outline" size="sm" onClick={handleAddImageUrl} className="w-full">
                <Plus size={16} className="mr-2" />
                Añadir Imagen
              </CyberButton>
            </div>
          )}

          {/* Video URL Input */}
          {postType === 'video' && (
            <Input
              placeholder="URL del video (YouTube, Vimeo, etc.)"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
            />
          )}
        </div>

        <DialogFooter>
          <CyberButton variant="outline" onClick={onClose}>
            Cancelar
          </CyberButton>
          <CyberButton onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? 'Publicando...' : 'Publicar'}
          </CyberButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}