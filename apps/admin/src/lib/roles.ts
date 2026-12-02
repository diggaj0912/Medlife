import {
  Building2,
  CalendarClock,
  ClipboardList,
  Droplet,
  FileSignature,
  FlaskConical,
  Gauge,
  HeartPulse,
  LifeBuoy,
  Package,
  Pill,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  Tag,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';

/** Portal roles (brief §3.N). Mirrors the backend `Role` enum introduced in Phase 1. */
export const ROLES = [
  'SUPER_ADMIN',
  'HOSPITAL_ADMIN',
  'DOCTOR',
  'LAB_ADMIN',
  'PHARMACY_ADMIN',
  'BLOOD_BANK_ADMIN',
  'PARTNER',
  'SUPPORT',
] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  SUPER_ADMIN: 'Super admin',
  HOSPITAL_ADMIN: 'Hospital',
  DOCTOR: 'Doctor',
  LAB_ADMIN: 'Lab',
  PHARMACY_ADMIN: 'Pharmacy',
  BLOOD_BANK_ADMIN: 'Blood bank',
  PARTNER: 'Stay / Food / Cab partner',
  SUPPORT: 'Support',
};

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Phase in which the screen is built (shown as a badge until then). */
  phase: number;
  roles: readonly Role[];
}

/** Single source of truth for portal navigation; filtered per role. */
export const NAV: readonly NavItem[] = [
  { href: '/', label: 'Dashboard', icon: Gauge, phase: 0, roles: ROLES },
  { href: '/verification', label: 'Provider verification', icon: ShieldCheck, phase: 9, roles: ['SUPER_ADMIN'] },
  { href: '/users', label: 'Users', icon: Users, phase: 9, roles: ['SUPER_ADMIN', 'SUPPORT'] },
  { href: '/coupons', label: 'Coupons & banners', icon: Tag, phase: 3, roles: ['SUPER_ADMIN'] },
  { href: '/audit', label: 'Audit logs', icon: ScrollText, phase: 9, roles: ['SUPER_ADMIN'] },
  { href: '/hospital', label: 'Hospital profile', icon: Building2, phase: 2, roles: ['HOSPITAL_ADMIN'] },
  { href: '/treatments', label: 'Treatment packages', icon: HeartPulse, phase: 5, roles: ['HOSPITAL_ADMIN'] },
  { href: '/availability', label: 'Availability', icon: CalendarClock, phase: 3, roles: ['DOCTOR'] },
  { href: '/appointments', label: 'Appointments', icon: Stethoscope, phase: 3, roles: ['DOCTOR', 'HOSPITAL_ADMIN'] },
  { href: '/consults', label: 'Video consults', icon: Video, phase: 4, roles: ['DOCTOR'] },
  { href: '/prescriptions', label: 'E-prescriptions', icon: FileSignature, phase: 4, roles: ['DOCTOR'] },
  { href: '/lab', label: 'Tests & samples', icon: FlaskConical, phase: 6, roles: ['LAB_ADMIN'] },
  { href: '/pharmacy', label: 'Rx verification queue', icon: Pill, phase: 6, roles: ['PHARMACY_ADMIN'] },
  { href: '/blood-stock', label: 'Blood stock', icon: Droplet, phase: 8, roles: ['BLOOD_BANK_ADMIN'] },
  { href: '/listings', label: 'Listings', icon: Package, phase: 8, roles: ['PARTNER'] },
  { href: '/requests', label: 'Booking requests', icon: ClipboardList, phase: 8, roles: ['PARTNER'] },
  { href: '/tickets', label: 'Support tickets', icon: LifeBuoy, phase: 9, roles: ['SUPPORT', 'SUPER_ADMIN'] },
];

export function navFor(role: Role): NavItem[] {
  return NAV.filter((item) => item.roles.includes(role));
}

export function isRole(value: string | null | undefined): value is Role {
  return value != null && (ROLES as readonly string[]).includes(value);
}
