import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin/', 
        '/api/', 
        '/profile/', 
        '/chats/', 
        '/notifications/',
        '/login/',
        '/register/'
      ],
    },
    sitemap: 'https://www.snowandgo.pl/sitemap.xml',
  }
}