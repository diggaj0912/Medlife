import type { ReactNode } from 'react';
import { Bell, CalendarCheck, ChevronDown, House, MapPin, Search, ShieldPlus, UserRound } from 'lucide-react';
import { cx } from './cx';

/* ---------------------------------------------------------- GradientScreen */

/** White → soft blue vertical gradient used by splash, auth and onboarding. */
export function GradientScreen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('min-h-dvh bg-brand-gradient', className)}>{children}</div>;
}

/* ------------------------------------------------------------------ TopBar */

export function TopBar({
  location,
  onLocationClick,
  hasUnread = false,
  onBellClick,
  avatarUrl,
  onAvatarClick,
}: {
  location: string;
  onLocationClick?: () => void;
  hasUnread?: boolean;
  onBellClick?: () => void;
  avatarUrl?: string;
  onAvatarClick?: () => void;
}) {
  return (
    <header className="flex items-center justify-between gap-3 py-2">
      <button
        type="button"
        onClick={onLocationClick}
        className="inline-flex min-h-10 min-w-0 items-center gap-1.5 rounded-full bg-card px-3 shadow-card"
        aria-label={`Current location: ${location}. Change location`}
      >
        <MapPin aria-hidden className="size-4 shrink-0 fill-primary text-card" />
        <span className="truncate text-sm font-medium text-text">{location}</span>
        <ChevronDown aria-hidden className="size-4 shrink-0 text-text-muted" />
      </button>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBellClick}
          aria-label={hasUnread ? 'Notifications, unread' : 'Notifications'}
          className="relative grid size-11 place-items-center rounded-full bg-card shadow-card"
        >
          <Bell aria-hidden className="size-5 text-text" />
          {hasUnread && (
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-danger ring-2 ring-card" />
          )}
        </button>
        <button
          type="button"
          onClick={onAvatarClick}
          aria-label="Profile"
          className="grid size-11 place-items-center overflow-hidden rounded-full bg-tile-blue shadow-card"
        >
          {avatarUrl ? (
            <img src={avatarUrl} alt="" className="size-full object-cover" />
          ) : (
            <UserRound aria-hidden className="size-5 text-primary" />
          )}
        </button>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------ BottomTabBar */

export type TabKey = 'home' | 'search' | 'bookings' | 'insurance' | 'profile';

export const BOTTOM_TABS: ReadonlyArray<{ key: TabKey; label: string; Icon: typeof House }> = [
  { key: 'home', label: 'Home', Icon: House },
  { key: 'search', label: 'Search', Icon: Search },
  { key: 'bookings', label: 'Your Bookings', Icon: CalendarCheck },
  { key: 'insurance', label: 'Insurance', Icon: ShieldPlus },
  { key: 'profile', label: 'Profile', Icon: UserRound },
];

export function BottomTabBar({
  active,
  onSelect,
  labels,
}: {
  active: TabKey;
  onSelect: (key: TabKey) => void;
  /** Localized labels; falls back to English. */
  labels?: Partial<Record<TabKey, string>>;
}) {
  return (
    <nav
      aria-label="Primary"
      className="sticky bottom-0 z-10 grid grid-cols-5 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]"
    >
      {BOTTOM_TABS.map(({ key, label, Icon }) => {
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelect(key)}
            className={cx(
              'flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px]',
              isActive ? 'text-primary' : 'text-text-muted',
            )}
          >
            <Icon aria-hidden className={cx('size-6', isActive && 'fill-primary/15')} />
            {labels?.[key] ?? label}
          </button>
        );
      })}
    </nav>
  );
}

/* --------------------------------------------------------------- StickyCTA */

export function StickyCTA({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'sticky bottom-0 z-10 flex gap-2 border-t border-border bg-card/95 p-4 backdrop-blur',
        'pb-[max(1rem,env(safe-area-inset-bottom))]',
        className,
      )}
    >
      {children}
    </div>
  );
}
