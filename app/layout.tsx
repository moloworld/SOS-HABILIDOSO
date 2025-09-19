import './globals.css';
import type { Metadata } from 'next';
// Poppins ya no se importa aquí, se mueve a RootLayoutClient
// import { Poppins } from 'next/font/google';
// Providers ya no se importa aquí, se mueve a RootLayoutClient
// import { Providers } from '@/components/providers/providers';
import { RootLayoutClient } from './RootLayoutClient'; // Importar el componente de cliente

// const poppins = Poppins({
//   subsets: ['latin'],
//   weight: ['300', '400', '500', '600', '700'],
// });

export const metadata: Metadata = {
  title: 'HABILIDO-SOS | Red Social de Fútbol',
  description: 'La red social futurista para amantes del fútbol. Conecta, comparte y celebra tu pasión por el deporte rey.',
  keywords: 'fútbol, red social, deportes, habilidades, goles, highlights',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <RootLayoutClient>
        {children}
      </RootLayoutClient>
    </html>
  );
}