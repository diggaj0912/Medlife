import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Star } from 'lucide-react';
import { cx } from './cx';
import { discountPercent, formatCount, formatINR } from '../format';

/* ------------------------------------------------------------------ Button */

export type ButtonVariant = 'primary' | 'soft' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  leadingIcon?: ReactNode;
}

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-text-inverse hover:bg-primary-pressed',
  soft: 'bg-primary-soft text-text-inverse hover:bg-primary',
  outline: 'border border-primary text-primary bg-card hover:bg-primary-tint',
  ghost: 'text-primary hover:bg-primary-tint',
  danger: 'bg-danger-bg text-danger hover:bg-danger hover:text-text-inverse',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-8 px-3 py-1 text-xs',
  md: 'min-h-11 px-4 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3.5 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  leadingIcon,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-button font-semibold transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:cursor-not-allowed disabled:opacity-50',
        sizeClasses[size],
        block && 'w-full',
        buttonVariants[variant],
        className,
      )}
      {...rest}
    >
      {leadingIcon}
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------- Chip */

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  selected?: boolean;
  leadingIcon?: ReactNode;
}

/** Pill chip. With `selected` it acts as a FilterChip (toggle) and exposes aria-pressed. */
export function Chip({ selected, leadingIcon, className, children, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cx(
        'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
        selected
          ? 'border-primary bg-primary-tint text-primary'
          : 'border-border bg-card text-text-muted hover:border-primary-soft',
        className,
      )}
      {...rest}
    >
      {leadingIcon}
      {children}
    </button>
  );
}

/* ------------------------------------------------------------- StatusBadge */

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const toneClasses: Record<StatusTone, string> = {
  success: 'bg-success-bg text-success border-success/30',
  warning: 'bg-warning-bg text-warning border-warning/30',
  danger: 'bg-danger-bg text-danger border-danger/30',
  info: 'bg-primary-tint text-primary border-primary/20',
  neutral: 'bg-tile-grey text-text-muted border-border',
};

export function StatusBadge({
  tone = 'success',
  children,
  className,
}: {
  tone?: StatusTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* --------------------------------------------------------------- RatingRow */

export function RatingRow({
  rating,
  reviewCount,
  trailing,
}: {
  rating: number;
  reviewCount?: number;
  trailing?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-1 text-xs text-text-muted">
      <Star aria-hidden className="size-3.5 fill-star text-star" />
      <span className="font-semibold text-text" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
        {rating.toFixed(1)}
      </span>
      {reviewCount !== undefined && <span>({formatCount(reviewCount)})</span>}
      {trailing && (
        <>
          <span aria-hidden>•</span>
          {trailing}
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- PriceTag */

export function PriceTag({ price, mrp }: { price: number; mrp?: number }) {
  const off = mrp ? discountPercent(mrp, price) : 0;
  return (
    <div className="flex flex-wrap items-baseline gap-1.5">
      <span className="text-sm font-bold text-text">{formatINR(price)}</span>
      {mrp !== undefined && off > 0 && (
        <>
          <span className="text-xs text-text-muted line-through">{formatINR(mrp)}</span>
          <span className="rounded bg-success-bg px-1 text-[10px] font-bold text-success">
            {off}% OFF
          </span>
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- Skeleton */

export function Skeleton({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx('animate-pulse rounded-card bg-tile-grey', className)} />
  );
}

/* -------------------------------------------------------------- EmptyState */

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      {icon && <div className="text-primary-soft">{icon}</div>}
      <p className="text-base font-semibold text-text">{title}</p>
      {description && <p className="max-w-xs text-sm text-text-muted">{description}</p>}
      {action}
    </div>
  );
}
