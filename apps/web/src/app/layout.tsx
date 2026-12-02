import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MEDIBYTE Healthcare — Hospitals, doctors & treatment costs',
    template: '%s · MEDIBYTE Healthcare',
  },
  description:
    'Find hospitals and doctors, compare treatment costs, book consultations, lab tests and medicines, and use insurance and government schemes, all in one app.',
  applicationName: 'MEDIBYTE Healthcare',
};

export const viewport: Viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={inter.variable}>
      <body className="antialiased" style={{ fontFamily: 'var(--font-inter), var(--font-sans)' }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
