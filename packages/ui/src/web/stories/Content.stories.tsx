import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Bed,
  Building2,
  CalendarDays,
  Droplet,
  FlaskConical,
  Grid2x2,
  HeartPulse,
  LogOut,
  Pill,
  ShieldPlus,
  Siren,
  Stethoscope,
  Users,
} from 'lucide-react';
import { DoctorCard, HospitalCard } from '../cards';
import { CategoryTile, HeroBanner, ListRow, StatTile } from '../tiles';
import { demoDoctor, demoHospital, placeholder } from './fixtures';

const meta: Meta = { title: 'Core/Content' };
export default meta;

export const HomeGrid: StoryObj = {
  render: () => (
    <div className="grid max-w-sm grid-cols-4 gap-y-3 rounded-card bg-card p-3 shadow-card">
      <CategoryTile tone="blue" label="Hospital" icon={<Building2 className="text-primary" />} />
      <CategoryTile tone="purple" label="Doctors" icon={<Stethoscope className="text-[#6D4AD8]" />} />
      <CategoryTile tone="red" label="Treatment" icon={<HeartPulse className="text-danger" />} />
      <CategoryTile tone="green" label="Medicines" icon={<Pill className="text-success" />} />
      <CategoryTile tone="orange" label="Lab Tests" icon={<FlaskConical className="text-warning" />} />
      <CategoryTile tone="red" label="Blood Bank" icon={<Droplet className="text-danger" />} />
      <CategoryTile tone="blue" label="Insurance" icon={<ShieldPlus className="text-primary" />} />
      <CategoryTile tone="grey" label="More" icon={<Grid2x2 className="text-text-muted" />} />
    </div>
  ),
};

export const Banner: StoryObj = {
  render: () => (
    <div className="max-w-md">
      <HeroBanner
        eyebrow="Trusted care, anywhere"
        title="Find the Right Hospital for Your Need"
        subtitle="Compare costs, check insurance and book with confidence."
        ctaLabel="Explore Hospitals"
        illustration={<img src={placeholder('🏥', '#DCE8FC')} alt="" className="size-24 rounded-xl" />}
        pageCount={3}
        activePage={0}
      />
    </div>
  ),
};

export const Stats: StoryObj = {
  render: () => (
    <div className="grid max-w-md grid-cols-4 gap-2">
      <StatTile icon={<Bed className="size-5" />} value="700+" label="Beds" />
      <StatTile icon={<Siren className="size-5" />} value="24/7" label="Emergency" />
      <StatTile icon={<Users className="size-5" />} value="500+" label="Patients" />
      <StatTile icon={<CalendarDays className="size-5" />} value="10+" label="Years Exp." />
    </div>
  ),
};

export const Rows: StoryObj = {
  render: () => (
    <div className="max-w-md divide-y divide-border rounded-card bg-card shadow-card">
      <ListRow icon={<Users className="size-5" />} title="My Family" subtitle="Add family members & manage their care" />
      <ListRow icon={<ShieldPlus className="size-5" />} title="Insurance & Schemes" subtitle="Manage insurance, TPA and government schemes" />
      <ListRow icon={<LogOut className="size-5 text-danger" />} title="Log Out" trailing={<span />} />
    </div>
  ),
};

export const Hospital: StoryObj = {
  render: () => (
    <div className="flex max-w-md flex-col gap-3">
      <HospitalCard hospital={demoHospital} />
      <HospitalCard
        hospital={{ ...demoHospital, name: 'Artemis Hospital', sector: 'Sec-51', rating: 4.3, reviewCount: 8300, distanceKm: 4.1, cashless: false }}
      />
    </div>
  ),
};

export const Doctor: StoryObj = {
  render: () => (
    <div className="flex max-w-md flex-col gap-3">
      <DoctorCard doctor={demoDoctor} />
      <DoctorCard
        doctor={{ ...demoDoctor, name: 'Dr. Sarah Johnson', speciality: 'Dermatologist', degrees: 'MD', online: false, verified: false, tags: ['Acne', 'Tan'] }}
      />
    </div>
  ),
};
