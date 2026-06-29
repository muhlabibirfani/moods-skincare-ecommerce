import type { MetadataRoute } from 'next';
import { publicProducts } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const staticRoutes = ['', '/products', '/quiz', '/cart', '/checkout', '/order-confirmation', '/account', '/about', '/contact', '/privacy-policy', '/terms', '/returns'];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.7,
    })),
    ...publicProducts.map((product) => ({
      url: `${siteUrl}/products/${product.id}`,
      lastModified: new Date(product.bpomVerifiedAt || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
