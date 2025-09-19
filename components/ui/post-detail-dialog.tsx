'use client';

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CyberButton } from '@/components/ui/cyber-button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Heart, MessageCircle, Share, Trophy, Zap, X, User as UserIcon, Football, Music, BookOpen, Palette, GraduationCap, HeartHandshake, Plus } from 'lucide-react'; // Asegurarse de que Plus esté importado
import { Post, Comment } from '@/types/user';
import { useAuth } from '@/components/providers/providers';
import { ReactionButton } from './reaction-button';
import { SharePostDialog } from './share-post-dialog';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { UserProfileDialog } from './user-profile-dialog';

interface PostDetailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
}

export function PostDetailDialog({ isOpen, onClose, post }: PostDetailDialogProps) {
  const { user: currentUser } = useAuth();
  const [newCommentContent, setNewCommentContent] = useState('');
  const [postComments, setPostComments] = useState<Comment[]>(post.comments || []);
  const [reactions, setReactions] = useState({
    likes: post.likes,
    celebrations: post.celebrations,
    golazos: post.golazos,
  });
  const [userReaction, setUserReaction] = useState<string | null>(null);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const [isUserProfileDialogOpen, setIsUserProfileDialogOpen] = useState(false);
  const [selectedUserForProfile, setSelectedUserForProfile] = useState<Post['user'] | null>(null);

  useEffect(() => {
    setPostComments(post.comments || []);
    setReactions({
      likes: post.likes,
      celebrations: post.celebrations,
      golazos: post.golazos,
    });
    setUserReaction(null);
  }, [post]);

  const handleReaction = (type: 'like' | 'celebration' | 'golazo') => {
    if (!currentUser) {
      toast.error('Debes iniciar sesión para reaccionar.');
      return;
    }

    setReactions(prev => {
      const newReactions = { ...prev };
      
      if (userReaction && userReaction !== type) {
        const oldKey = userReaction === 'like' ? 'likes' : userReaction === 'celebration' ? 'celebrations' : 'golazos';
        newReactions[oldKey] = Math.max(0, newReactions[oldKey] - 1);
      }
      
      const newKey = type === 'like' ? 'likes' : type === 'celebration' ? 'celebrations' : 'golazos';
      if (userReaction === type) {
        newReactions[newKey] = Math.max(0, newReactions[newKey] - 1);
        setUserReaction(null);
      } else {
        newReactions[newKey] = newReactions[newKey] + 1;
        setUserReaction(type);
      }
      
      return newReactions;
    });
  };

  const handleAddComment = () => {
    if (!currentUser) {
      toast.error('Debes iniciar sesión para comentar.');
      return;
    }
    if (newCommentContent.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        userId: currentUser.id,
        user: {
          id: currentUser.id,
          username: currentUser.username,
          displayName: currentUser.displayName,
          avatar: currentUser.avatar,
          email: currentUser.email,
          followers: currentUser.followers,
          following: currentUser.following,
          posts: currentUser.posts,
          createdAt: currentUser.createdAt,
        },
        content: newCommentContent.trim(),
        likes: 0,
        createdAt: new Date().toISOString(),
      };
      setPostComments(prev => [comment, ...prev]);
      setNewCommentContent('');
      toast.success('Comentario añadido!');
    }
  };

  const handleShare = () => {
    setIsShareDialogOpen(true);
  };

  const handleOpenUserProfile = (user: Post['user']) => {
    setSelectedUserForProfile(user);
    setIsUserProfileDialogOpen(true);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Hace unos minutos';
    if (diffInHours < 24) return `Hace ${diffInHours}h`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  const getCategoryIcon = (category: Post['category']) => {
    switch (category) {
      case 'football': return <Football size={12} className="text-neon-green" />;
      case 'general_sport': return <HeartHandshake size={12} className="text-blue-400" />;
      case 'culture': return <BookOpen size={12} className="text-purple-400" />;
      case 'music': return <Music size={12} className="text-pink-400" />;
      case 'dance': return <Palette size={12} className="text-yellow-400" />;
      case 'education': return <GraduationCap size={12} className="text-orange-400" />;
      case 'other': return <Plus size={12} className="text-gray-400" />; // Manejo explícito para 'other'
      default: return null;
    }
  };

  const getCategoryLabel = (category: Post['category']) => {
    switch (category) {
      case 'football': return 'Fútbol';
      case 'general_sport': return 'Deporte General';
      case 'culture': return 'Cultura';
      case 'music': return 'Música';
      case 'dance': return 'Baile';
      case 'education': return 'Educación';
      case 'other': return 'Otro';
      default: return '';
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-3xl lg:max-w-4xl h-[90vh] flex flex-col glass-card border-neon-green/20 p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-white flex items-center space-x-2">
              <MessageCircle size={20} className="text-neon-green" />
              <span>Detalles de la Publicación</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Explora la publicación completa y sus interacciones.
            </DialogDescription>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto p-6 pt-4 scrollbar-hide">
            {/* Post Content */}
            <div className="space-y-4 mb-6">
              {/* User Info */}
              <button 
                onClick={() => handleOpenUserProfile(post.user)}
                className="flex items-center space-x-3 group"
              >
                <img
                  src={post.user.avatar}
                  alt={post.user.displayName}
                  className="w-12 h-12 rounded-full ring-2 ring-neon-green/50 group-hover:ring-neon-blue transition-all duration-300"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-white group-hover:text-neon-green transition-colors">{post.user.displayName}</h3>
                    <span className="text-gray-400 text-sm group-hover:text-white transition-colors">@{post.user.username}</span>
                    {post.type === 'highlight' && (
                      <div className="flex items-center space-x-1 bg-yellow-500/20 px-2 py-1 rounded-full">
                        <Trophy className="text-yellow-400" size={12} />
                        <span className="text-yellow-400 text-xs font-medium">HIGHLIGHT</span>
                      </div>
                    )}
                    {post.category && (
                      <div className="flex items-center space-x-1 bg-white/10 px-2 py-1 rounded-full text-xs text-gray-300">
                        {getCategoryIcon(post.category)}
                        <span>{getCategoryLabel(post.category)}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    {post.user.position && (
                      <>
                        <span>{post.user.position}</span>
                        <span>•</span>
                      </>
                    )}
                    {post.user.team && (
                      <>
                        <span>{post.user.team}</span>
                        <span>•</span>
                      </>
                    )}
                    <span>{formatTimeAgo(post.createdAt)}</span>
                  </div>
                </div>
              </button>

              {/* Post Text Content */}
              <p className="text-white leading-relaxed text-lg">{post.content}</p>

              {/* Images */}
              {post.images && post.images.length > 0 && (
                <div className={`grid gap-2 rounded-xl overflow-hidden ${
                  post.images.length === 1 ? 'grid-cols-1' : 
                  post.images.length === 2 ? 'grid-cols-2' : 
                  'grid-cols-2'
                }`}>
                  {post.images.map((image, index) => (
                    <div 
                      key={index} 
                      className={`relative overflow-hidden ${
                        post.images!.length === 3 && index === 0 ? 'col-span-2' : ''
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Post image ${index + 1}`}
                        className="w-full h-64 object-cover"
                      />
                      {post.type === 'highlight' && index === 0 && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-4">
                          <div className="flex items-center space-x-2 text-white">
                            <Zap className="text-yellow-400" size={20} />
                            <span className="font-medium">Momento Destacado</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Video */}
              {post.video && (
                <div className="relative rounded-xl overflow-hidden">
                  <video
                    src={post.video}
                    controls
                    className="w-full h-auto max-h-[400px] object-contain"
                    poster="https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800"
                  />
                </div>
              )}
            </div>

            {/* Reactions & Share */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center space-x-1">
                <ReactionButton
                  icon={Heart}
                  count={reactions.likes}
                  color="text-red-400"
                  hoverColor="hover:text-red-300"
                  active={userReaction === 'like'}
                  onClick={() => handleReaction('like')}
                  label="Me gusta"
                />
                
                <ReactionButton
                  icon={Trophy}
                  count={reactions.celebrations}
                  color="text-yellow-400"
                  hoverColor="hover:text-yellow-300"
                  active={userReaction === 'celebration'}
                  onClick={() => handleReaction('celebration')}
                  label="Celebración"
                />
                
                <ReactionButton
                  icon={Zap}
                  count={reactions.golazos}
                  color="text-neon-green"
                  hoverColor="hover:text-neon-green/80"
                  active={userReaction === 'golazo'}
                  onClick={() => handleReaction('golazo')}
                  label="¡Golazo!"
                />
              </div>
              
              <button 
                onClick={handleShare}
                className="flex items-center space-x-2 px-3 py-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                <Share size={18} />
                <span className="text-sm">Compartir</span>
              </button>
            </div>

            {/* Comments Section */}
            <div className="space-y-4 pt-4 border-t border-white/10 mt-6">
              <h3 className="text-xl font-semibold text-white">Comentarios ({postComments.length})</h3>
              
              {/* Add Comment */}
              <div className="flex space-x-3">
                <img
                  src={currentUser?.avatar || 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'}
                  alt={currentUser?.displayName || 'Tu avatar'}
                  className="w-8 h-8 rounded-full ring-2 ring-neon-green/30"
                />
                <div className="flex-1 flex space-x-2">
                  <input
                    type="text"
                    value={newCommentContent}
                    onChange={(e) => setNewCommentContent(e.target.value)}
                    placeholder="Escribe un comentario..."
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                    disabled={!currentUser}
                  />
                  <CyberButton size="sm" onClick={handleAddComment} disabled={!newCommentContent.trim() || !currentUser}>
                    Enviar
                  </CyberButton>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-3">
                {postComments.length === 0 ? (
                  <p className="text-gray-400 text-sm text-center py-4">Sé el primero en comentar esta publicación.</p>
                ) : (
                  postComments.map((comment) => (
                    <div key={comment.id} className="flex space-x-3">
                      <button 
                        onClick={() => handleOpenUserProfile(comment.user)}
                        className="group"
                      >
                        <img
                          src={comment.user.avatar}
                          alt={comment.user.displayName}
                          className="w-8 h-8 rounded-full ring-2 ring-neon-green/30 group-hover:ring-neon-blue transition-all duration-300"
                        />
                      </button>
                      <div className="flex-1">
                        <div className="bg-white/5 rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-white text-sm group-hover:text-neon-green transition-colors">{comment.user.displayName}</span>
                            <span className="text-gray-400 text-xs group-hover:text-white transition-colors">@{comment.user.username}</span>
                          </div>
                          <p className="text-gray-300 text-sm">{comment.content}</p>
                        </div>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-400">
                          <span>{formatTimeAgo(comment.createdAt)}</span>
                          <button className="hover:text-white transition-colors">Responder</button>
                          <button className="flex items-center space-x-1 hover:text-red-400 transition-colors">
                            <Heart size={12} />
                            <span>{comment.likes}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <SharePostDialog 
            isOpen={isShareDialogOpen} 
            onClose={() => setIsShareDialogOpen(false)} 
            postUrl={`${window.location.origin}/feed/${post.id}`}
          />
        </DialogContent>
      </Dialog>

      {isUserProfileDialogOpen && selectedUserForProfile && (
        <UserProfileDialog
          isOpen={isUserProfileDialogOpen}
          onClose={() => setIsUserProfileDialogOpen(false)}
          profileUser={selectedUserForProfile}
        />
      )}
    </>
  );
}