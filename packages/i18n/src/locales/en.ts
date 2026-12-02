/** English — source of truth for translation keys. */
export const en = {
  common: {
    appName: 'MEDIBYTE',
    tagline: 'Healthcare',
    continue: 'Continue',
    next: 'Next',
    submit: 'Submit',
    finish: 'Finish',
    cancel: 'Cancel',
    retry: 'Try again',
    viewAll: 'View all',
    loading: 'Loading…',
    comingSoon: 'Coming soon',
    errorGeneric: 'Something went wrong. Please try again.',
    estimateDisclaimer: 'Costs and coverage shown are estimates and may vary.',
  },
  tabs: {
    home: 'Home',
    search: 'Search',
    bookings: 'Your Bookings',
    insurance: 'Insurance',
    profile: 'Profile',
  },
  home: {
    searchDoctor: 'Search doctor, condition…',
    selectLocation: 'Select location',
    chooseDate: 'Choose date',
    insurance: 'Insurance',
    findResults: 'Find Results',
    promoEyebrow: 'Trusted care, anywhere',
    promoTitle: 'Find the Right Hospital for Your Need',
    promoSubtitle: 'Compare costs, check insurance and book with confidence.',
    promoCta: 'Explore Hospitals',
  },
  categories: {
    hospital: 'Hospital',
    doctors: 'Doctors',
    treatment: 'Treatment',
    medicines: 'Medicines',
    labTests: 'Lab Tests',
    bloodBank: 'Blood Bank',
    insurance: 'Insurance',
    more: 'More',
  },
  empty: {
    bookingsTitle: 'No bookings yet',
    bookingsBody: 'Your appointments, lab tests, orders and stays will appear here.',
    searchTitle: 'Search everything',
    searchBody: 'Doctors, hospitals, treatments, tests and medicines in one place.',
    insuranceTitle: 'Add your health insurance',
    insuranceBody: 'Use cashless treatment and check coverage before you book.',
    profileTitle: 'Sign in to see your profile',
    profileBody: 'Manage family members, records and preferences.',
  },
} as const;

type DeepStringRecord<T> = { [K in keyof T]: T[K] extends string ? string : DeepStringRecord<T[K]> };
type DeepPartial<T> = { [K in keyof T]?: T[K] extends string ? string : DeepPartial<T[K]> };

/** Shape every complete locale must satisfy. */
export type Messages = DeepStringRecord<typeof en>;
/** Shape for scaffolded locales (missing keys fall back to English). */
export type PartialMessages = DeepPartial<typeof en>;
