'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { Sidebar } from '@/components/navigation/sidebar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { MessageSquare, Search } from 'lucide-react';
import { ChatPreview, Message } from '@/types/user';
import { cn } from '@/lib/utils';
import { ChatInterface } from '@/components/ui/chat-interface'; // Importar el nuevo componente

// Mock data for chat previews
const mockChats: ChatPreview[] = [
  {
    id: 'chat1',
    otherUser: {
      id: '2',
      email: 'maria@example.com',
      username: 'maria_skills',
      displayName: 'María González',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      followers: 0, following: 0, posts: 0, createdAt: '',
    },
    lastMessage: '¡Claro! Nos vemos en el campo el sábado.',
    timestamp: '2024-05-10T14:30:00Z',
    unreadCount: 1,
    messages: [
      { id: 'm1', senderId: '2', content: 'Hola, ¿cómo estás?', timestamp: '2024-05-10T14:25:00Z', type: 'text' },
      { id: 'm2', senderId: '1', content: '¡Todo bien! ¿Qué tal tú?', timestamp: '2024-05-10T14:26:00Z', type: 'text' },
      { id: 'm3', senderId: '2', content: 'Genial. Quería preguntarte si estás libre para jugar el sábado.', timestamp: '2024-05-10T14:28:00Z', type: 'text' },
      { id: 'm4', senderId: '1', content: 'Sí, estoy libre. ¿A qué hora y dónde?', timestamp: '2024-05-10T14:29:00Z', type: 'text' },
      { id: 'm5', senderId: '2', content: '¡Claro! Nos vemos en el campo el sábado.', timestamp: '2024-05-10T14:30:00Z', type: 'text' },
    ],
  },
  {
    id: 'chat2',
    otherUser: {
      id: '3',
      email: 'carlos@example.com',
      username: 'carlos_gk',
      displayName: 'Carlos Mendoza',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      followers: 0, following: 0, posts: 0, createdAt: '',
    },
    lastMessage: '¿Viste el gol de ayer? ¡Impresionante!',
    timestamp: '2024-05-09T18:00:00Z',
    unreadCount: 0,
    messages: [
      { id: 'm6', senderId: '3', content: '¡Hola! ¿Viste el gol de ayer? ¡Impresionante!', timestamp: '2024-05-09T18:00:00Z', type: 'text' },
      { id: 'm7', senderId: '1', content: '¡Sí! Fue increíble, una jugada de otro nivel.', timestamp: '2024-05-09T18:05:00Z', type: 'text' },
    ],
  },
  {
    id: 'chat3',
    otherUser: {
      id: '4',
      email: 'ana@example.com',
      username: 'ana_striker',
      displayName: 'Ana Rodríguez',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      followers: 0, following: 0, posts: 0, createdAt: '',
    },
    lastMessage: 'Necesitamos coordinar el próximo entrenamiento.',
    timestamp: '2024-05-08T09:15:00Z',
    unreadCount: 3,
    messages: [
      { id: 'm8', senderId: '4', content: 'Hola, ¿cómo va todo?', timestamp: '2024-05-08T09:00:00Z', type: 'text' },
      { id: 'm9', senderId: '4', content: 'Necesitamos coordinar el próximo entrenamiento.', timestamp: '2024-05-08T09:15:00Z', type: 'text' },
    ],
  },
  {
    id: 'chat4',
    otherUser: {
      id: '5',
      email: 'luis@example.com',
      username: 'luis_defense',
      displayName: 'Luis Ramírez',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      followers: 0, following: 0, posts: 0, createdAt: '',
    },
    lastMessage: '¡Buena defensa en el último partido!',
    timestamp: '2024-05-07T11:20:00Z',
    unreadCount: 0,
    messages: [
      { id: 'm10', senderId: '5', content: '¡Hola! Quería felicitarte por la defensa en el último partido.', timestamp: '2024-05-07T11:18:00Z', type: 'text' },
      { id: 'm11', senderId: '1', content: '¡Muchas gracias! Trabajamos duro para eso.', timestamp: '2024-05-07T11:19:00Z', type: 'text' },
      { id: 'm12', senderId: '5', content: '¡Buena defensa en el último partido!', timestamp: '2024-05-07T11:20:00Z', type: 'text' },
    ],
  },
];

export default function MessagesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [chats, setChats] = useState<ChatPreview[]>(mockChats);
  const [searchQuery, setSearchQuery] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedChat, setSelectedChat] = useState<ChatPreview | null>(null);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInMinutes < 1) return 'Ahora';
    if (diffInMinutes < 60) return `Hace ${diffInMinutes}m`;
    if (diffInHours < 24) return `Hace ${diffInHours}h`;
    if (diffInDays < 7) return `Hace ${diffInDays}d`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  const handleChatClick = (chat: ChatPreview) => {
    setSelectedChat(chat);
    setIsChatOpen(true);
    // Optionally mark as read
    setChats(prevChats => prevChats.map(c => 
      c.id === chat.id ? { ...c, unreadCount: 0 } : c
    ));
  };

  const filteredChats = chats.filter(chat =>
    chat.otherUser.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.otherUser.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Sidebar />
      
      <main className="pb-20 lg:ml-64 lg:pb-0">
        <div className="max-w-4xl mx-auto p-4 space-y-6">
          {/* Header */}
          <div className="glass-card p-6">
            <h1 className="text-2xl font-bold text-white flex items-center space-x-2 mb-2">
              <MessageSquare className="text-neon-green" />
              <span>Mensajes</span>
            </h1>
            <p className="text-gray-400">Tu bandeja de entrada de chats</p>

            {/* Search Input */}
            <div className="relative mt-4">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar chats..."
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green/50"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="space-y-4">
            {filteredChats.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <MessageSquare className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-white mb-2">No hay chats activos</h3>
                <p className="text-gray-400">Comienza una conversación con tus amigos o conexiones.</p>
              </div>
            ) : (
              filteredChats.map((chat) => (
                <div
                  key={chat.id}
                  className={cn(
                    "football-card p-4 flex items-center space-x-4 cursor-pointer transition-all duration-300",
                    chat.unreadCount > 0 ? "border-neon-green/50 bg-neon-green/5" : ""
                  )}
                  onClick={() => handleChatClick(chat)}
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={chat.otherUser.avatar}
                      alt={chat.otherUser.displayName}
                      className="w-14 h-14 rounded-full ring-2 ring-neon-blue/30"
                    />
                    {chat.unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-white">{chat.otherUser.displayName}</h3>
                      <span className="text-gray-500 text-xs">{formatTimeAgo(chat.timestamp)}</span>
                    </div>
                    <p className="text-gray-300 text-sm line-clamp-1">{chat.lastMessage}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      <MobileNav />

      {selectedChat && (
        <ChatInterface
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          chat={selectedChat}
        />
      )}
    </div>
  );
}