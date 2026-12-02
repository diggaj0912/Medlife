import Link from 'next/link';
import {
  BadgeCheck,
  Building2,
  Droplet,
  FlaskConical,
  HeartPulse,
  Languages,
  LockKeyhole,
  Pill,
  ShieldPlus,
  Stethoscope,
  Video,
  Wallet,
} from 'lucide-react';
import { Logo } from '@/components/Logo';

// DESIGN-NOTE: No Figma frame exists for the web landing page; it reuses the app's tokens, tile style and copy.
const SERVICES = [
  { title: 'Hospitals', body: 'NABH-accredited hospitals near you, with cashless status upfront.', Icon: Building2, tile: 'bg-tile-blue text-primary' },
  { title: 'Doctors', body: 'Verified specialists with real ratings and open slots.', Icon: Stethoscope, tile: 'bg-tile-purple text-[#6D4AD8]' },
  { title: 'Treatment costs', body: 'Compare package prices across hospitals before you decide.', Icon: HeartPulse, tile: 'bg-tile-red text-danger' },
  { title: 'Video consults', body: 'Talk to a doctor from home and get an e-prescription.', Icon: Video, tile: 'bg-tile-blue text-primary' },
  { title: 'Medicines', body: 'Order with a verified prescription, delivered home or to the ward.', Icon: Pill, tile: 'bg-tile-green text-success' },
  { title: 'Lab tests', body: 'NABL labs, home sample collection, reports in 24 hours.', Icon: FlaskConical, tile: 'bg-tile-orange text-warning' },
  { title: 'Blood bank', body: 'Live availability by blood group at verified banks.', Icon: Droplet, tile: 'bg-tile-red text-danger' },
  { title: 'Insurance & schemes', body: 'Use your policy, Ayushman Bharat, CGHS or ESIC.', Icon: ShieldPlus, tile: 'bg-tile-blue text-primary' },
] as const;

const STEPS = [
  { n: 1, title: 'Search', body: 'Tell us the doctor, condition or treatment and your city.' },
  { n: 2, title: 'Compare', body: 'See ratings, distance, costs and insurance coverage side by side.' },
  { n: 3, title: 'Book', body: 'Pick a slot, pay securely, and get reminders, plus a stay and cab if you need them.' },
] as const;

const TRUST = [
  { title: 'Verified providers', body: 'Every hospital, doctor and lab is KYC-checked.', Icon: BadgeCheck },
  { title: 'Private by design', body: 'Your records are encrypted, and you control consent (DPDP Act).', Icon: LockKeyhole },
  { title: '14 Indian languages', body: 'Use the app in Hindi, Tamil, Bangla, Urdu and more.', Icon: Languages },
  { title: 'Transparent pricing', body: 'All prices in ₹; cost and coverage estimates are clearly labelled.', Icon: Wallet },
] as const;

export default function LandingPage() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo compact />
          <nav aria-label="Main" className="flex items-center gap-2 text-sm">
            <a href="#services" className="hidden px-3 py-2 text-text-muted hover:text-text sm:inline">
              Services
            </a>
            <a href="#how" className="hidden px-3 py-2 text-text-muted hover:text-text sm:inline">
              How it works
            </a>
            <Link
              href="/app"
              className="inline-flex min-h-11 items-center rounded-button bg-primary px-4 font-semibold text-text-inverse hover:bg-primary-pressed"
            >
              Open app
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-brand-gradient">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
            <div className="flex flex-col gap-5">
              <span className="self-start rounded-full bg-primary-tint px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Trusted care, anywhere
              </span>
              <h1 className="text-4xl font-bold leading-tight text-text md:text-5xl">
                Find the right hospital for your need
              </h1>
              <p className="max-w-lg text-lg text-text-muted">
                Discover hospitals and doctors, compare treatment costs, book in-person or video
                consultations, and use your insurance, all in one place.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/app"
                  className="inline-flex min-h-12 items-center rounded-button bg-primary px-6 text-base font-semibold text-text-inverse hover:bg-primary-pressed"
                >
                  Explore hospitals
                </Link>
                <a
                  href="#download"
                  className="inline-flex min-h-12 items-center rounded-button border border-primary bg-card px-6 text-base font-semibold text-primary hover:bg-primary-tint"
                >
                  Get the app
                </a>
              </div>
            </div>
            <div aria-hidden className="grid grid-cols-4 gap-4 rounded-card bg-card p-6 shadow-card">
              {SERVICES.map(({ title, Icon, tile }) => (
                <div key={title} className="flex flex-col items-center gap-2 text-center">
                  <span className={`grid size-14 place-items-center rounded-2xl shadow-card ${tile}`}>
                    <Icon className="size-6" />
                  </span>
                  <span className="text-xs text-text-muted">{title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold text-text md:text-3xl">Everything around a hospital visit</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(({ title, body, Icon, tile }) => (
              <li key={title} className="flex flex-col gap-3 rounded-card bg-card p-5 shadow-card">
                <span className={`grid size-11 place-items-center rounded-xl ${tile}`}>
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="text-base font-semibold text-text">{title}</h3>
                <p className="text-sm text-text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="how" className="bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-2xl font-bold text-text md:text-3xl">How it works</h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-base font-bold text-text-inverse">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-text">{s.title}</h3>
                    <p className="mt-1 text-sm text-text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold text-text md:text-3xl">Why patients trust MEDIBYTE</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map(({ title, body, Icon }) => (
              <li key={title} className="flex flex-col gap-2 rounded-card border border-border bg-card p-5">
                <Icon aria-hidden className="size-6 text-primary" />
                <h3 className="text-base font-semibold text-text">{title}</h3>
                <p className="text-sm text-text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="download" className="bg-brand-gradient">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-16 text-center">
            <h2 className="text-2xl font-bold text-text md:text-3xl">Get the MEDIBYTE app</h2>
            <p className="max-w-md text-text-muted">Available soon on Android and iOS.</p>
            <div className="flex gap-3">
              {/* Store links go live with the Phase 9 store listing. */}
              <span className="inline-flex min-h-12 items-center rounded-button bg-text px-5 text-sm font-semibold text-text-inverse">
                Google Play: coming soon
              </span>
              <span className="inline-flex min-h-12 items-center rounded-button bg-text px-5 text-sm font-semibold text-text-inverse">
                App Store: coming soon
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-text-muted sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} MEDIBYTE Healthcare</span>
          <span>Costs and coverage shown are estimates and may vary.</span>
        </div>
      </footer>
    </>
  );
}
