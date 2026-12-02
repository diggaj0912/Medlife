import type { Metadata } from 'next';
// Self-hosted Inter (no build-time Google Fonts fetch; see DECISIONS D-014).
import '@fontsource-variable/inter';
import { Suspense } from 'react';
import { Shell } from './Shell';
import './globals.css';


export const metadata: Metadata = {
  title: { default: 'MEDIBYTE Partner Portal', template: '%s · MEDIBYTE Portal' },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased" style={{ fontFamily: "'Inter Variable', var(--font-sans)" }}>
        <Suspense>
          <Shell>{children}</Shell>
        </Suspense>
      </body>
    </html>
  );
}
