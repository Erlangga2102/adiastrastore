import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/admin', name: 'Adiastra Store Admin', short_name: 'Adiastra Admin',
    description: 'Panel pengelolaan Adiastra Store', start_url: '/admin', scope: '/',
    display: 'standalone', background_color: '#f5f7fb', theme_color: '#0f172a',
    icons: [
      { src: '/icon.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
      { src: '/icon.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' },
    ],
  }
}