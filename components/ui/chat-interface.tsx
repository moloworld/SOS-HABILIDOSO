'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CyberButton } from '@/components/ui/cyber-button';
import { Input } from '@/components/ui/input';
import { X, Send, Smile, Image as ImageIcon, Video } from 'lucide-react';
import { ChatPreview, Message } from '@/types/user';
import { useAuth } from '@/components/providers/providers';
import { cn } from '@/lib/utils';

interface ChatInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
  chat: ChatPreview;
}

export function ChatInterface({ isOpen, onClose, chat }: ChatInterfaceProps) {
  const { user: currentUser } = useAuth();
  const [messages, setMessages] = useState<Message[]>(chat.messages);
  const [newMessageContent, setNewMessageContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(chat.messages);
    scrollToBottom();
  }, [chat.messages]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (newMessageContent.trim() && currentUser) {
      const newMessage: Message = {
        id: Date.now().toString(),
        senderId: currentUser.id,
        content: newMessageContent.trim(),
        timestamp: new Date().toISOString(),
        type: 'text',
      };
      setMessages(prev => [...prev, newMessage]);
      setNewMessageContent('');
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl h-[90vh] flex flex-col glass-card border-neon-green/20 p-0">
        <DialogHeader className="p-4 border-b border-white/10 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <img
              src={chat.otherUser.avatar}
              alt={chat.otherUser.displayName}
              className="w-10 h-10 rounded-full ring-2 ring-neon-blue/30"
            />
            <div>
              <DialogTitle className="text-white text-lg">{chat.otherUser.displayName}</DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">@{chat.otherUser.username}</DialogDescription>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors"
          >
            <X size={20} />
          </button>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex',
                message.senderId === currentUser?.id ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={cn(
                  'max-w-[70%] p-3 rounded-xl',
                  message.senderId === currentUser?.id
                    ? 'bg-neon-green/20 text-white rounded-br-none'
                    : 'bg-white/10 text-gray-200 rounded-bl-none'
                )}
              >
                <p className="text-sm">{message.content}</p>
                <span className="text-xs text-gray-500 mt-1 block text-right">
                  {formatTime(message.timestamp)}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-white/10 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <CyberButton variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <Smile size={20} />
            </CyberButton>
            <CyberButton variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <ImageIcon size={20} />
            </CyberButton>
            <CyberButton variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <Video size={20} />
            </CyberButton>
            <Input
              placeholder="Escribe un mensaje..."
              value={newMessageContent}
              onChange={(e) => setNewMessageContent(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:ring-neon-green/50"
            />
            <CyberButton onClick={handleSendMessage} disabled={!newMessageContent.trim()}>
              <Send size={20} />
            </CyberButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}