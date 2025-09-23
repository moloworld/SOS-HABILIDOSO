'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
// import logo from '@/app/assets/logo.png'; // Eliminar esta importación
import { cn } from '@/lib/utils';
import { TruncatedIcosahedron } from './truncated-icosahedron';

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

export function SplashScreen({ onAnimationComplete }: SplashScreenProps) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      onAnimationComplete();
    }, 1500);

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  if (!showSplash) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-gradient-to-br from-cyber-dark via-cyber-gray to-cyber-light text-white">
      <TruncatedIcosahedron 
        logoSrc="/logo.png" // Usar la ruta pública
        logoAlt="SOS-HABILIDOSO Logo" 
        logoWidth={250} 
        logoHeight={250} 
      />
      <h1 className="text-7xl font-bold text-neon-green font-hastro absolute bottom-1/4 animate-pulse-slow">HABILIDO-SOS</h1>
      <p className="text-xl text-gray-300 absolute bottom-[calc(1/4*100vh-4rem)]">Cargando tu pasión por el fútbol...</p>
    </div>
  );
}