import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.arnapurnaevents.in'
  const lastModified = new Date('2026-11-28')

  const mainRoutes = ['', '/about', '/services', '/gallery', '/contact']
  const legalRoutes = ['/privacy-policy', '/refund-policy', '/terms-conditions']

  return [
    ...mainRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
    })),
    ...legalRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ]
}