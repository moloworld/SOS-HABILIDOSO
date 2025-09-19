'use client';

import React from 'react';
import { Poppins } from 'next/font/google';
import { Providers } from '@/components/providers/providers';
import { AppWrapper } from './AppWrapper'; // Importar el nuevo componente AppWrapper

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

interface RootLayoutClientProps {
  children: React.ReactNode;
}

export function RootLayoutClient({ children }: RootLayoutClientProps) {
  return (
    <body className={poppins.className}>
      <Providers>
        <AppWrapper>
          {children}
        </AppWrapper>
      </Providers>
    </body>
  );
}