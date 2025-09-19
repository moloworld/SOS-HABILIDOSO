'use client';

import React, { useState } from 'react';
import { Providers } from '@/components/providers/providers';
import { SplashScreen } from '@/components/ui/splash-screen';
import { Poppins } from 'next/font/google'; // Importar Poppins aquí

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
          <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-cyber-gray to-cyber-light">
            {children}
          </div>
        </Providers>
      )}
    </body>
  );
}