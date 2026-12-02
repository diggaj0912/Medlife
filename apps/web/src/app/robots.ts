import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/app', '/admin'] }],
    // sitemap.xml is generated from hospital/doctor/treatment data in Phase 2.
    sitemap: `${site}/sitemap.xml`,
  };
}
