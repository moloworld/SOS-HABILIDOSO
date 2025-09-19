import { ImageResponse } from '@vercel/og'; // Cambiado de 'next/og' a '@vercel/og'
import logo from './assets/logo.png';

export const runtime = 'edge';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: 'transparent',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      >
        <img
          src={logo.src}
          alt="Favicon"
          width={32}
          height={32}
          style={{ borderRadius: '8px' }} // Pequeño borde redondeado para el favicon
        />
      </div>
    ),
    {
      ...size,
    }
  );
}