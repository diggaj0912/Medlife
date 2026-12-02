/** MEDIBYTE logo: interlocking outlined cross + wordmark with arrow underline (from the splash screen). */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="#2F4A7A"
      strokeWidth="3"
      aria-hidden
      className={className}
    >
      <rect x="35" y="5" width="20" height="55" />
      <rect x="45" y="40" width="20" height="55" />
      <rect x="5" y="35" width="55" height="20" />
      <rect x="40" y="45" width="55" height="20" />
      <rect x="38" y="38" width="24" height="24" transform="rotate(45 50 50)" fill="#fff" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2" aria-label="MEDIBYTE Healthcare">
      <LogoMark size={compact ? 32 : 40} />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-wide text-text">MEDIBYTE</span>
        <span className="flex items-center gap-1 text-xs text-primary">
          Healthcare
          <svg width="40" height="6" viewBox="0 0 40 6" aria-hidden>
            <path d="M0 3h37" stroke="currentColor" strokeWidth="1" />
            <path d="M34 0l4 3-4 3" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </span>
      </span>
    </span>
  );
}
