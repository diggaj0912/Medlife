import type { DoctorCardData, HospitalCardData } from '../cards';

/** Inline SVG placeholder so stories render offline and never hotlink real photos. */
export function placeholder(label: string, bg = '#CFE0FB'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" font-family="sans-serif" font-size="18" fill="#2F4A7A" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Fictionalized demo records (see brief §4).
export const demoHospital: HospitalCardData = {
  name: 'Medanta – The Medicity',
  imageUrl: placeholder('Hospital'),
  sector: 'Sec-38',
  city: 'Gurugram',
  rating: 4.5,
  reviewCount: 12400,
  distanceKm: 2.3,
  type: 'Multi-Speciality',
  accreditations: ['NABH'],
  cashless: true,
};

export const demoDoctor: DoctorCardData = {
  name: 'Dr. Emmy Carter',
  photoUrl: placeholder('Dr', '#E4F6EA'),
  speciality: 'General Physician',
  degrees: 'MBBS',
  experienceYears: 8,
  rating: 4.5,
  reviewCount: 345,
  tags: ['Fever', 'Cold', 'Headache', 'Cough', 'Fatigue'],
  online: true,
  verified: true,
};
