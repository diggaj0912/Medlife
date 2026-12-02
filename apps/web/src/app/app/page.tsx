'use client';

import {
  Building2,
  Droplet,
  FlaskConical,
  Grid2x2,
  HeartPulse,
  Pill,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { CategoryTile, HeroBanner, TopBar, type TileTone } from '@medibyte/ui/web';
import { ApiStatus } from './ApiStatus';

// DESIGN-NOTE: The 4-field search card ("Find Results") lands with Phase 2 search; Phase 0 shows the shell.
const CATEGORIES: ReadonlyArray<{ label: string; tone: TileTone; icon: React.ReactNode }> = [
  { label: 'Hospital', tone: 'blue', icon: <Building2 className="text-primary" /> },
  { label: 'Doctors', tone: 'purple', icon: <Stethoscope className="text-[#6D4AD8]" /> },
  { label: 'Treatment', tone: 'red', icon: <HeartPulse className="text-danger" /> },
  { label: 'Medicines', tone: 'green', icon: <Pill className="text-success" /> },
  { label: 'Lab Tests', tone: 'orange', icon: <FlaskConical className="text-warning" /> },
  { label: 'Blood Bank', tone: 'red', icon: <Droplet className="text-danger" /> },
  { label: 'Insurance', tone: 'blue', icon: <ShieldPlus className="text-primary" /> },
  { label: 'More', tone: 'grey', icon: <Grid2x2 className="text-text-muted" /> },
];

export default function AppHome() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-4">
      <TopBar location="Gurugram, Haryana" hasUnread />
      <HeroBanner
        eyebrow="Trusted care, anywhere"
        title="Find the Right Hospital for Your Need"
        subtitle="Compare costs, check insurance and book with confidence."
        ctaLabel="Explore Hospitals"
        pageCount={3}
      />
      <section aria-label="Services" className="grid grid-cols-4 gap-y-3 rounded-card bg-card p-3 shadow-card">
        {CATEGORIES.map((c) => (
          <CategoryTile key={c.label} label={c.label} tone={c.tone} icon={c.icon} />
        ))}
      </section>
      <ApiStatus />
    </div>
  );
}
