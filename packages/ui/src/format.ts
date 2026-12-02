/**
 * Locale-aware formatters shared by every client. Fixes the design inconsistencies called out in the
 * brief: all money is INR in the Indian numbering system, and times are proper 12-hour format.
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** ₹1,90,000 — full Indian-grouped rupee amount (amount in rupees, rounded). */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

/**
 * Compact rupee amount used on price-range cards: ₹999, ₹45K, ₹1.9 L, ₹2.4 Cr.
 * One decimal, trailing ".0" dropped.
 */
export function formatINRCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  const trim = (n: number) => n.toFixed(1).replace(/\.0$/, '');
  if (abs >= 1_00_00_000) return `${sign}₹${trim(abs / 1_00_00_000)} Cr`;
  if (abs >= 1_00_000) return `${sign}₹${trim(abs / 1_00_000)} L`;
  if (abs >= 10_000) return `${sign}₹${trim(abs / 1_000)}K`;
  return formatINR(amount);
}

/** ₹1.9 L – ₹2.4 L */
export function formatINRRange(min: number, max: number): string {
  return `${formatINRCompact(min)} – ${formatINRCompact(max)}`;
}

/** Percentage discount between MRP and selling price, floored ("20% OFF"). */
export function discountPercent(mrp: number, price: number): number {
  if (mrp <= 0 || price >= mrp) return 0;
  return Math.floor(((mrp - price) / mrp) * 100);
}

/**
 * "15:30" → "3:30 PM". Accepts HH:mm (24h). Never produces "15.00 PM".
 */
export function formatTime12h(hhmm: string): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(hhmm);
  if (!match) throw new RangeError(`Invalid time "${hhmm}", expected HH:mm`);
  const h = Number(match[1]);
  const m = match[2];
  if (h > 23 || Number(m) > 59) throw new RangeError(`Invalid time "${hhmm}"`);
  const period = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${period}`;
}

/** 12.4K style count for review totals. */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

/** "2.3 km" / "850 m" */
export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace(/\.0$/, '')} km`;
}
