'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation'; // Importar usePathname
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
  const pathname = usePathname();
  const initialRender = useRef(true); // Para manejar la primera carga de forma diferente

  useEffect(() => {
    // En la carga inicial del componente, mostramos la splash screen por 3 segundos.
    if (initialRender.current) {
      initialRender.current = false;
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 3000);
      return () => clearTimeout(timer);
    }

    // En cambios de ruta subsiguientes (navegación), mostramos la splash screen por 3 segundos.
    setShowSplash(true);
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [pathname]); // Este efecto se ejecuta cada vez que la ruta cambia

  return (
    <body className={poppins.className}>
      {showSplash ? (
        <SplashScreen />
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