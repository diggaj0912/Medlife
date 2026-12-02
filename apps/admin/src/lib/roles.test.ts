import { describe, expect, it } from 'vitest';
import { NAV, ROLES, isRole, navFor } from './roles';

describe('role-based navigation', () => {
  it('gives every role a dashboard', () => {
    for (const role of ROLES) expect(navFor(role).map((i) => i.href)).toContain('/');
  });

  it('keeps super-admin-only screens away from providers', () => {
    expect(navFor('DOCTOR').some((i) => i.href === '/audit')).toBe(false);
    expect(navFor('SUPER_ADMIN').some((i) => i.href === '/audit')).toBe(true);
  });

  it('doctor sees availability, consults and e-prescriptions', () => {
    expect(navFor('DOCTOR').map((i) => i.href)).toEqual(
      expect.arrayContaining(['/availability', '/consults', '/prescriptions']),
    );
  });

  it('has unique hrefs', () => {
    expect(new Set(NAV.map((i) => i.href)).size).toBe(NAV.length);
  });

  it('validates role strings', () => {
    expect(isRole('LAB_ADMIN')).toBe(true);
    expect(isRole('ROOT')).toBe(false);
    expect(isRole(null)).toBe(false);
  });
});
