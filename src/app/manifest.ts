import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Snow&Go - Znajdź ekipę',
    short_name: 'Snow&Go',
    description: 'Platforma do szukania towarzyszy na wyjazdy sportowe.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f5f7',
    theme_color: '#0066cc',
    icons: [
      {
        src: '/icon-192x192.jpg?v=2',
        sizes: '192x192',
        type: 'image/jpeg',
      },
      {
        src: '/icon-512x512.jpg?v=2',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  }
}