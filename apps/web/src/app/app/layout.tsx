import type { Metadata } from 'next';
import { AppChrome } from './AppChrome';

export const metadata: Metadata = {
  title: 'App',
  robots: { index: false, follow: false },
};

export default function PatientAppLayout({ children }: { children: React.ReactNode }) {
  return <AppChrome>{children}</AppChrome>;
}
