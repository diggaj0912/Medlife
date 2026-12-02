import type { Metadata, Viewport } from 'next';
// Self-hosted Inter (no build-time Google Fonts fetch; see DECISIONS D-014).
import '@fontsource-variable/inter';
import { Providers } from './providers';
import './globals.css';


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
    <html lang="en" dir="ltr">
      <body className="antialiased" style={{ fontFamily: "'Inter Variable', var(--font-sans)" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
