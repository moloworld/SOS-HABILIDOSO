'use client';

import React, { useState } from 'react';
import { Providers } from '@/components/providers/providers';
import { SplashScreen } from '@/components/ui/splash-screen';
import { Poppins } from 'next/font/google'; // Importar Poppins aquí
import { FloatingChatButton } from '@/components/ui/floating-chat-button'; // Importar el botón flotante

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

interface RootLayoutClientProps {
  children: React.ReactNode;
}

export function RootLayoutClient({ children }: RootLayoutClientProps) {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <body className={poppins.className}>
      {showSplash ? (
        <SplashScreen onAnimationComplete={handleSplashComplete} />
      ) : (
        <Providers>
          <div className="min-h-screen"> 
            {children}
            <FloatingChatButton /> {/* Renderizar el botón flotante aquí */}
          </div>
        </Providers>
      )}
    </body>
  );
}