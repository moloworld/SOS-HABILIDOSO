'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import logo from '@/app/assets/logo.png'; // Importar el logo
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

export function SplashScreen({ onAnimationComplete }: SplashScreenProps) {
  const [showLogo, setShowLogo] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLogo(false);
      onAnimationComplete();
    }, 3000); // La splash screen se mostrará durante 3 segundos

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  if (!showLogo) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-gradient-to-br from-cyber-dark via-cyber-gray to-cyber-light text-white">
      <div className="flex flex-col items-center space-y-4">
        <Image
          src={logo}
          alt="SOS-HABILIDOSO Logo"
          width={250} // Tamaño grande
          height={250} // Tamaño grande
          className="animate-spin-360" // Aplicar la animación de giro
          priority // Cargar la imagen con alta prioridad
        />
        <h1 className="text-7xl font-bold text-neon-green font-hastro animate-pulse-slow">HABILIDO-SOS</h1>
        <p className="text-xl text-gray-300 mt-4">Cargando tu pasión por el fútbol...</p>
      </div>
    </div>
  );
}