'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageSquare } from 'lucide-react';
import { CyberButton } from './cyber-button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/providers/providers';

export function FloatingChatButton() {
  const { user } = useAuth();
  const pathname = usePathname();
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // Initialize position to bottom-right on mount
  useEffect(() => {
    const setInitialPosition = () => {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        // Set initial position 16px from right and bottom
        setPosition({
          x: window.innerWidth - rect.width - 16, 
          y: window.innerHeight - rect.height - 16,
        });
      }
    };
    setInitialPosition();
    window.addEventListener('resize', setInitialPosition);
    return () => window.removeEventListener('resize', setInitialPosition);
  }, []);

  // Reset isDragging state when pathname changes (e.g., navigating to/from messages page)
  useEffect(() => {
    setIsDragging(false);
  }, [pathname]);

  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setOffset({
        x: clientX - rect.left,
        y: clientY - rect.top,
      });
    }
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isDragging) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      let newX = clientX - offset.x;
      let newY = clientY - offset.y;

      const padding = 16;
      newX = Math.max(padding, Math.min(newX, window.innerWidth - rect.width - padding));
      newY = Math.max(padding, Math.min(newY, window.innerHeight - rect.height - padding));

      setPosition({ x: newX, y: newY });
    }
  }, [isDragging, offset]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleMouseMove);
      document.addEventListener('touchend', handleMouseUp);
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleMouseMove);
      document.removeEventListener('touchend', handleMouseUp);
    };
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleMouseMove);
      document.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  if (!user || pathname === '/messages') {
    return null;
  }

  return (
    <Link
      href="/messages"
      ref={buttonRef}
      className={cn(
        "fixed z-[1000] cursor-grab active:cursor-grabbing",
        "transition-transform duration-100 ease-out",
      )}
      style={{
        left: position.x,
        top: position.y,
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
    >
      <CyberButton size="lg" className="rounded-full p-4 shadow-neon-blue">
        <MessageSquare size={24} className="text-white" />
      </CyberButton>
    </Link>
  );
}