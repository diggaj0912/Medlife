/**
 * MEDIBYTE design tokens — single source of truth for web (Tailwind v4 theme.css) and native (StyleSheet).
 * Derived from the Figma screens. `theme.css` MUST mirror `colors`; a unit test enforces it.
 * Dark-mode values are reserved in `darkColors` and not wired yet (Phase 9).
 */

export const colors = {
  primary: '#2563EB',
  primaryPressed: '#1D4ED8',
  primarySoft: '#6B9BF2',
  primaryTint: '#EAF1FE',
  brandNavy: '#2F4A7A',
  gradientFrom: '#FFFFFF',
  gradientTo: '#8DBBF7',
  surface: '#F4F7FD',
  card: '#FFFFFF',
  border: '#E2E8F0',
  text: '#0F172A',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',
  success: '#16A34A',
  successBg: '#DCFCE7',
  warning: '#D97706',
  warningBg: '#FEF3C7',
  danger: '#DC2626',
  dangerBg: '#FEE2E2',
  star: '#F59E0B',
  // Pastel category tiles (Home grid, Lab categories, etc.)
  tileBlue: '#E3EDFD',
  tilePurple: '#EDE7FB',
  tileRed: '#FDE6E6',
  tileGreen: '#E4F6EA',
  tileOrange: '#FDEEDF',
  tileGrey: '#EEF0F4',
} as const;

export type ColorToken = keyof typeof colors;

/** Reserved for dark mode; intentionally partial until Phase 9. */
export const darkColors: Partial<Record<ColorToken, string>> = {
  surface: '#0B1220',
  card: '#111A2E',
  text: '#E2E8F0',
  textMuted: '#94A3B8',
  border: '#1E293B',
};

export const radii = {
  sm: 8,
  button: 12,
  card: 16,
  sheet: 24,
  pill: 999,
} as const;

/** 4-pt spacing scale. */
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
} as const;

export const fontFamily = {
  sans: 'Inter',
} as const;

export const typeScale = {
  display: { size: 28, lineHeight: 34, weight: '700' },
  title: { size: 24, lineHeight: 30, weight: '700' },
  section: { size: 18, lineHeight: 24, weight: '600' },
  subsection: { size: 16, lineHeight: 22, weight: '600' },
  body: { size: 14, lineHeight: 20, weight: '400' },
  caption: { size: 12, lineHeight: 16, weight: '400' },
} as const;

export type TypeVariant = keyof typeof typeScale;

export const shadows = {
  card: '0 4px 16px rgba(37,99,235,0.08)',
} as const;

/** Native equivalent of `shadows.card`. */
export const nativeShadow = {
  card: {
    shadowColor: '#2563EB',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
} as const;

/** Minimum touch target (pt/px), per accessibility NFR. */
export const minTouchTarget = 44;

export const tokens = { colors, darkColors, radii, spacing, fontFamily, typeScale, shadows } as const;
