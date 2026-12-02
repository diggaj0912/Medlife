import type { ReactNode } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { cx } from './cx';
import { Button } from './primitives';

export type TileTone = 'blue' | 'purple' | 'red' | 'green' | 'orange' | 'grey';

const tileBg: Record<TileTone, string> = {
  blue: 'bg-tile-blue',
  purple: 'bg-tile-purple',
  red: 'bg-tile-red',
  green: 'bg-tile-green',
  orange: 'bg-tile-orange',
  grey: 'bg-tile-grey',
};

/* ------------------------------------------------------------ CategoryTile */

export function CategoryTile({
  icon,
  label,
  tone = 'blue',
  onClick,
}: {
  icon: ReactNode;
  label: string;
  tone?: TileTone;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-w-16 flex-col items-center gap-1.5 rounded-card p-1 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <span
        className={cx(
          'grid size-14 place-items-center rounded-2xl shadow-card transition-transform group-hover:-translate-y-0.5',
          tileBg[tone],
        )}
      >
        {icon}
      </span>
      <span className="text-center text-xs text-text-muted">{label}</span>
    </button>
  );
}

/* ---------------------------------------------------------------- StatTile */

export function StatTile({
  icon,
  value,
  label,
  onClick,
}: {
  icon?: ReactNode;
  value: ReactNode;
  label: string;
  onClick?: () => void;
}) {
  const Comp = onClick ? 'button' : 'div';
  return (
    <Comp
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className="flex flex-col items-center gap-1 rounded-card bg-tile-blue/60 p-3 text-center"
    >
      {icon && <span className="text-primary">{icon}</span>}
      <span className="text-base font-bold text-text">{value}</span>
      <span className="text-xs text-text-muted">{label}</span>
    </Comp>
  );
}

/* ----------------------------------------------------------------- ListRow */

export function ListRow({
  icon,
  title,
  subtitle,
  trailing,
  onClick,
  href,
}: {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
  onClick?: () => void;
  href?: string;
}) {
  const content = (
    <>
      {icon && <span className="grid size-10 shrink-0 place-items-center text-text-muted">{icon}</span>}
      <span className="flex min-w-0 flex-1 flex-col text-left">
        <span className="truncate text-sm font-medium text-text">{title}</span>
        {subtitle && <span className="truncate text-xs text-text-muted">{subtitle}</span>}
      </span>
      {trailing ?? <ChevronRight aria-hidden className="size-4 text-text-muted" />}
    </>
  );
  const cls =
    'flex min-h-14 w-full items-center gap-3 px-4 py-2 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary';
  if (href) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {content}
    </button>
  );
}

/* -------------------------------------------------------------- HeroBanner */

export function HeroBanner({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  onCta,
  illustration,
  pageCount,
  activePage = 0,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  onCta?: () => void;
  illustration?: ReactNode;
  pageCount?: number;
  activePage?: number;
}) {
  return (
    <section className="relative overflow-hidden rounded-card bg-linear-to-br from-primary-tint to-tile-blue p-4 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {eyebrow && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
              {eyebrow}
            </span>
          )}
          <h3 className="text-lg font-bold leading-tight text-text">{title}</h3>
          {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
          {ctaLabel && (
            <Button
              size="sm" className="mt-1 self-start rounded-full"
              onClick={onCta}
            >
              {ctaLabel} <ArrowRight aria-hidden className="size-3.5" />
            </Button>
          )}
        </div>
        {illustration && <div className="shrink-0">{illustration}</div>}
      </div>
      {pageCount !== undefined && pageCount > 1 && (
        <div className="mt-3 flex justify-center gap-1" aria-hidden>
          {Array.from({ length: pageCount }, (_, i) => (
            <span
              key={i}
              className={cx(
                'h-1.5 rounded-full transition-all',
                i === activePage ? 'w-4 bg-primary' : 'w-1.5 bg-primary-soft/50',
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
