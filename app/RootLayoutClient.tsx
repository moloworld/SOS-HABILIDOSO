'use client';

import React, { useState, useEffect } from 'react';
// usePathname ya no es necesario aquí si solo se usaba para la splash screen en cada navegación
// import { usePathname } from 'next/navigation'; 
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
  // Eliminamos usePathname ya que no lo usaremos para controlar la splash screen en cada navegación
  // const pathname = usePathname();
  // const initialRender = useRef(true); // Ya no es necesario con la lógica simplificada

  useEffect(() => {
    // Este efecto se ejecuta solo una vez en la carga inicial del componente.
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000); // La splash screen se mostrará durante 3 segundos.

    return () => clearTimeout(timer);
  }, []); // El array de dependencias vacío asegura que se ejecute solo una vez al montar.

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