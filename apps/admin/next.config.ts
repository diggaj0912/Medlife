import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Served under /admin on the shared Vercel domain (vercel.json rewrites). Kept the same locally
  // (http://localhost:3001/admin) so links and assets behave identically in dev and prod.
  basePath: '/admin',
  // Workspace packages ship TypeScript source; Next compiles them.
  transpilePackages: ['@medibyte/ui', '@medibyte/i18n', '@medibyte/api-client'],
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
        ],
      },
    ];
  },
};

export default nextConfig;
