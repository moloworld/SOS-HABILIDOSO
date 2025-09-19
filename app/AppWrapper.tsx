'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/providers/providers';
import { SplashScreen } from '@/components/ui/splash-screen';

interface AppWrapperProps {
  children: React.ReactNode;
}

export function AppWrapper({ children }: AppWrapperProps) {
  const { user } = useAuth();
  const pathname = usePathname();
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthChecked, setIsAuthChecked] = useState(false); // Para saber si ya se verificó el estado de autenticación

  useEffect(() => {
    // Si estamos en la página de autenticación, no mostramos la splash screen.
    if (pathname === '/') {
      setShowSplash(false);
      setIsAuthChecked(true);
      return;
    }

    // Verificamos si la splash screen ya se mostró en esta sesión del navegador.
    const hasSeenSplashThisSession = sessionStorage.getItem('hasSeenSplashThisSession');

    // Si el usuario está autenticado Y la splash ya se mostró en esta sesión, la ocultamos inmediatamente.
    if (user && hasSeenSplashThisSession === 'true') {
      setShowSplash(false);
      setIsAuthChecked(true);
      return;
    }

    // Si el usuario está autenticado Y la splash NO se ha mostrado en esta sesión, la mostramos por 3 segundos.
    if (user && hasSeenSplashThisSession !== 'true') {
      setShowSplash(true);
      const timer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem('hasSeenSplashThisSession', 'true'); // Marcamos que ya se mostró
        setIsAuthChecked(true);
      }, 3000);
      return () => clearTimeout(timer);
    }

    // Si no hay usuario y no estamos en la página de autenticación (ej. intentando acceder a /feed directamente),
    // o si el estado del usuario aún no se ha resuelto, mostramos la splash por un breve tiempo
    // para evitar un parpadeo o contenido sin cargar.
    if (!isAuthChecked) {
        const timer = setTimeout(() => {
            setShowSplash(false);
            setIsAuthChecked(true);
        }, 3000); // Duración de la splash screen
        return () => clearTimeout(timer);
    }

  }, [user, pathname, isAuthChecked]); // Se ejecuta cuando el usuario o la ruta cambian

  // Mientras la splash se muestra o el estado de autenticación no se ha verificado, mostramos la splash.
  if (!isAuthChecked || showSplash) {
    return <SplashScreen />;
  }

  // Una vez que la splash ha terminado y el estado está listo, renderizamos el contenido de la aplicación.
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-cyber-gray to-cyber-light">
      {children}
    </div>
  );
}