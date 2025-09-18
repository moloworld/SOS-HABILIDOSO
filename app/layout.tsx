import './globals.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Providers } from '@/components/providers/providers';

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'SOS-HABILIDOSO | Red Social de Fútbol',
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
      <body className={poppins.className}>
        <Providers>
          <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-cyber-gray to-cyber-light">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}