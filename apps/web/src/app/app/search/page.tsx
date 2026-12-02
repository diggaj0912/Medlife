import { SearchIcon } from 'lucide-react';
import { EmptyState } from '@medibyte/ui/web';

export const metadata = { title: 'Search' };

// Phase 0 shell. Built in a later phase (see README "Roadmap").
export default function Page() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="py-2 text-2xl font-bold text-text">Search</h1>
      <EmptyState icon={<SearchIcon className="size-12" />} title="Search everything" description="Doctors, hospitals, treatments, tests and medicines in one place." />
    </div>
  );
}
