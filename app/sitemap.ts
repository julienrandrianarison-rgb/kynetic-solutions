import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/legal-info'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages = [
    { path: '', priority: 1, changeFrequency: 'monthly' as const },
    { path: '/portfolio', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/qui-sommes-nous', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/nous-rejoindre', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/mentions-legales', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/confidentialite', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/conditions-generales', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const },
  ]
  return pages.map((p) => ({
    url: `${siteUrl}${p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))
}
