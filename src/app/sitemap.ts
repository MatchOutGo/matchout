import { createClient } from '@/utils/supabase/server'
import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.snowandgo.pl'
  const supabase = await createClient()

  // 1. Получаем все опубликованные поездки
  const { data: listings } = await supabase
    .from('listings')
    .select('id, created_at')
    .eq('status', 'published')

  const listingUrls = listings?.map((listing) => ({
    url: `${baseUrl}/listings/${listing.id}`,
    lastModified: listing.created_at ? new Date(listing.created_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  })) || []

  // 2. Статические страницы
  const routes = ['', '/listings', '/search', '/faq', '/contact', '/terms', '/privacy'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.5,
  }))

  return [...routes, ...listingUrls]
}