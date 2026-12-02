'use client';

import { useSearchParams } from 'next/navigation';
import { StatTile, StatusBadge } from '@medibyte/ui/web';
import { ROLE_LABELS, isRole, navFor } from '@/lib/roles';

export default function Dashboard() {
  const raw = useSearchParams().get('role');
  const role = isRole(raw) ? raw : 'SUPER_ADMIN';
  const upcoming = navFor(role).filter((i) => i.phase > 0);

  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-text">{ROLE_LABELS[role]} dashboard</h1>
        <StatusBadge tone="info">Phase 0 shell</StatusBadge>
      </div>
      <section aria-label="Key metrics" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {/* Real KPIs are wired per role as each module ships. */}
        <StatTile value="—" label="Today" />
        <StatTile value="—" label="This week" />
        <StatTile value="—" label="Pending actions" />
        <StatTile value="—" label="Rating" />
      </section>
      <section className="rounded-card bg-card p-5 shadow-card">
        <h2 className="text-base font-semibold text-text">Coming to this portal</h2>
        <ul className="mt-3 divide-y divide-border">
          {upcoming.map(({ href, label, phase, icon: Icon }) => (
            <li key={href} className="flex items-center gap-3 py-2.5 text-sm">
              <Icon aria-hidden className="size-4 text-text-muted" />
              <span className="flex-1 text-text">{label}</span>
              <span className="text-xs text-text-muted">Phase {phase}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
