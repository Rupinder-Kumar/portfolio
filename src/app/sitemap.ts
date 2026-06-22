import type { MetadataRoute } from 'next';
import { projects } from '@/lib/data';

const siteUrl = 'https://rupinderkumar.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/about', '/contact', '/portfolio'].map((route) => ({
    url: `${siteUrl}${route}/`,
    lastModified: new Date(),
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}/`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
