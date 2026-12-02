// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  discountPercent,
  formatCount,
  formatDistance,
  formatINR,
  formatINRCompact,
  formatINRRange,
  formatTime12h,
} from './format';

describe('formatINR', () => {
  it('uses Indian digit grouping', () => {
    expect(formatINR(190000)).toBe('₹1,90,000');
    expect(formatINR(1248)).toBe('₹1,248');
  });
});

describe('formatINRCompact', () => {
  it.each([
    [999, '₹999'],
    [45000, '₹45K'],
    [190000, '₹1.9 L'],
    [100000, '₹1 L'],
    [24000000, '₹2.4 Cr'],
  ])('%d → %s', (input, expected) => {
    expect(formatINRCompact(input)).toBe(expected);
  });

  it('formats ranges', () => {
    expect(formatINRRange(190000, 240000)).toBe('₹1.9 L – ₹2.4 L');
  });
});

describe('formatTime12h', () => {
  it.each([
    ['00:00', '12:00 AM'],
    ['09:30', '9:30 AM'],
    ['12:00', '12:00 PM'],
    ['15:00', '3:00 PM'],
    ['23:59', '11:59 PM'],
  ])('%s → %s', (input, expected) => {
    expect(formatTime12h(input)).toBe(expected);
  });

  it('rejects invalid input', () => {
    expect(() => formatTime12h('15.00')).toThrow(RangeError);
    expect(() => formatTime12h('24:00')).toThrow(RangeError);
  });
});

describe('misc', () => {
  it('discount percent', () => {
    expect(discountPercent(239, 189)).toBe(20);
    expect(discountPercent(100, 120)).toBe(0);
  });
  it('counts and distance', () => {
    expect(formatCount(12400)).toBe('12.4K');
    expect(formatCount(853)).toBe('853');
    expect(formatDistance(2.3)).toBe('2.3 km');
    expect(formatDistance(0.85)).toBe('850 m');
  });
});
