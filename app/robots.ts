import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: [] }],
    sitemap: 'https://iptv-trends-usa.com/sitemap.xml',
  };
}
