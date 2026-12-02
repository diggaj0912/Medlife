'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { cx } from '@medibyte/ui/web';
import { ROLES, ROLE_LABELS, isRole, navFor, type Role } from '@/lib/roles';

/**
 * Portal chrome with a role-filtered sidebar.
 * DESIGN-NOTE: Until Phase 1 auth, the role comes from `?role=` (dev preview switcher). After Phase 1 it comes
 * from the JWT, and the switcher is removed. Server APIs enforce roles regardless of what the UI shows.
 */
export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get('role');
  const role: Role = isRole(raw) ? raw : 'SUPER_ADMIN';
  const items = navFor(role);
  const withRole = (href: string) => `${href}?role=${role}`;

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="border-b border-border bg-card md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between gap-2 px-4 py-4">
          <span className="text-base font-bold text-text">
            MEDIBYTE <span className="font-medium text-primary">Portal</span>
          </span>
        </div>
        <div className="px-4 pb-3">
          <label htmlFor="role" className="mb-1 block text-xs font-medium text-text-muted">
            Preview as (dev only)
          </label>
          <select
            id="role"
            value={role}
            onChange={(e) => router.push(`${pathname}?role=${e.target.value}`)}
            className="min-h-11 w-full rounded-button border border-border bg-card px-3 text-sm"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABELS[r]}
              </option>
            ))}
          </select>
        </div>
        <nav aria-label="Portal" className="flex gap-1 overflow-x-auto px-2 pb-3 md:flex-col md:overflow-visible">
          {items.map(({ href, label, icon: Icon, phase }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={withRole(href)}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex min-h-11 shrink-0 items-center gap-3 rounded-button px-3 text-sm',
                  active ? 'bg-primary-tint font-semibold text-primary' : 'text-text-muted hover:bg-surface hover:text-text',
                )}
              >
                <Icon aria-hidden className="size-4" />
                <span className="flex-1 whitespace-nowrap">{label}</span>
                {phase > 0 && (
                  <span className="rounded-full bg-tile-grey px-1.5 text-[10px] text-text-muted">P{phase}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
