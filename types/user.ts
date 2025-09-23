export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar: string;
  coverPhoto?: string;
  position?: string;
  team?: string;
  bio?: string;
  followers: number;
  following: number;
  posts: number;
  createdAt: string;
  friendIds?: string[]; // Nuevo campo para almacenar IDs de amigos
  interests?: string[]; // Nuevo campo para almacenar intereses del usuario
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  images?: string[];
  video?: string;
  type: 'text' | 'image' | 'video' | 'highlight';
  category?: 'football' | 'general_sport' | 'culture' | 'music' | 'dance' | 'education' | 'other'; // Nuevo campo para la categoría de la publicación
  likes: number;
  celebrations: number;
  golazos: number;
  comments: Comment[];
  createdAt: string;
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  content: string;
  likes: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'friend_request';
  fromUser: User;
  postId?: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'video' | 'emoji';
  imageUrl?: string;
  videoUrl?: string;
  emoji?: string;
}

export interface ChatPreview {
  id: string;
  otherUser: User;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  messages: Message[]; // Añadido para el historial de mensajes
}