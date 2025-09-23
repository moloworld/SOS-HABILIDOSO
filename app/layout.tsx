import './globals.css';
import type { Metadata } from 'next';
import { RootLayoutClient } from './RootLayoutClient';

export const metadata: Metadata = {
  title: 'HABILIDO-SOS | Red Social de Fútbol',
  description: 'La red social futurista para amantes del fútbol. Conecta, comparte y celebra tu pasión por el deporte rey.',
  keywords: 'fútbol, red social, deportes, habilidades, goles, highlights',
  icons: {
    icon: '/logo.png', // Establecer el favicon
  },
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