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
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  images?: string[];
  video?: string;
  type: 'text' | 'image' | 'video' | 'highlight';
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