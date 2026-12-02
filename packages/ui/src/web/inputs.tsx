import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { Mic, Search } from 'lucide-react';
import { cx } from './cx';

/* --------------------------------------------------------------- SearchBar */

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Accessible label; defaults to the placeholder. */
  label?: string;
  onVoice?: () => void;
  trailing?: ReactNode;
}

export function SearchBar({ label, onVoice, trailing, className, placeholder, ...rest }: SearchBarProps) {
  return (
    <div
      className={cx(
        'flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 shadow-card',
        'focus-within:border-primary',
        className,
      )}
    >
      <Search aria-hidden className="size-4 shrink-0 text-text-muted" />
      <input
        type="search"
        aria-label={label ?? placeholder ?? 'Search'}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-text outline-none placeholder:text-text-muted"
        {...rest}
      />
      {onVoice && (
        <button
          type="button"
          onClick={onVoice}
          aria-label="Search by voice"
          className="grid size-8 place-items-center rounded-full text-text-muted hover:bg-primary-tint"
        >
          <Mic className="size-4" />
        </button>
      )}
      {trailing}
    </div>
  );
}

/* ----------------------------------------------------------- SegmentedTabs */

export interface SegmentedTab<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

export interface SegmentedTabsProps<T extends string> {
  tabs: ReadonlyArray<SegmentedTab<T>>;
  value: T;
  onChange: (value: T) => void;
  /** "pill" = filled blue pill (module headers); "underline" = detail-page tabs. */
  variant?: 'pill' | 'underline';
  ariaLabel?: string;
}

export function SegmentedTabs<T extends string>({
  tabs,
  value,
  onChange,
  variant = 'pill',
  ariaLabel,
}: SegmentedTabsProps<T>) {
  const id = useId();
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cx(
        'flex w-full gap-1 overflow-x-auto',
        variant === 'pill' ? 'rounded-full bg-card p-1 shadow-card' : 'border-b border-border',
      )}
    >
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            id={`${id}-${tab.value}`}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cx(
              'inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap px-3 text-sm font-medium transition-colors',
              variant === 'pill'
                ? active
                  ? 'rounded-full bg-primary text-text-inverse'
                  : 'rounded-full text-text hover:bg-primary-tint'
                : active
                  ? '-mb-px border-b-2 border-primary text-primary'
                  : 'text-text-muted hover:text-text',
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
