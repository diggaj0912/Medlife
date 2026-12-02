'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BOTTOM_TABS, BottomTabBar, cx, type TabKey } from '@medibyte/ui/web';
import { Logo } from '@/components/Logo';

const TAB_PATHS: Record<TabKey, string> = {
  home: '/app',
  search: '/app/search',
  bookings: '/app/bookings',
  insurance: '/app/insurance',
  profile: '/app/profile',
};

function activeTab(pathname: string): TabKey {
  const match = (Object.entries(TAB_PATHS) as Array<[TabKey, string]>)
    .filter(([key]) => key !== 'home')
    .find(([, path]) => pathname.startsWith(path));
  return match ? match[0] : 'home';
}

/**
 * Responsive patient chrome: desktop gets a top nav, mobile web mirrors the app with bottom tabs.
 */
export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const active = activeTab(pathname);

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="hidden border-b border-border bg-card md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" aria-label="MEDIBYTE home">
            <Logo compact />
          </Link>
          <nav aria-label="Primary" className="flex gap-1">
            {BOTTOM_TABS.map(({ key, label, Icon }) => (
              <Link
                key={key}
                href={TAB_PATHS[key]}
                aria-current={key === active ? 'page' : undefined}
                className={cx(
                  'inline-flex min-h-11 items-center gap-2 rounded-button px-3 text-sm font-medium',
                  key === active ? 'bg-primary-tint text-primary' : 'text-text-muted hover:text-text',
                )}
              >
                <Icon aria-hidden className="size-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-4">{children}</main>

      <div className="md:hidden">
        <BottomTabBar active={active} onSelect={(key) => router.push(TAB_PATHS[key])} />
      </div>
    </div>
  );
}
