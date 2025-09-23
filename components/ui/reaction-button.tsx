'use client';

import { DivideIcon as LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReactionButtonProps {
  icon: LucideIcon;
  count: number;
  color: string;
  hoverColor: string;
  active: boolean;
  onClick: () => void;
  label: string;
}

export function ReactionButton({ 
  icon: Icon, 
  count, 
  color, 
  hoverColor, 
  active, 
  onClick, 
  label 
}: ReactionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center space-x-2 px-2 py-1 rounded-lg transition-all duration-300 group', // Reducido px-3 py-2 a px-2 py-1
        active 
          ? `${color} bg-white/10 scale-105` 
          : `text-gray-400 hover:text-white hover:bg-white/10 ${hoverColor}`
      )}
      title={label}
    >
      <Icon 
        size={18} 
        className={cn(
          'transition-all duration-300',
          active && 'animate-pulse'
        )} 
      />
      <span className="text-sm font-medium">{count}</span>
    </button>
  );
}