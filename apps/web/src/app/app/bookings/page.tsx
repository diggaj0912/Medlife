import { CalendarCheck } from 'lucide-react';
import { EmptyState } from '@medibyte/ui/web';

export const metadata = { title: 'My Bookings' };

// Phase 0 shell. Built in a later phase (see README "Roadmap").
export default function Page() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="py-2 text-2xl font-bold text-text">My Bookings</h1>
      <EmptyState icon={<CalendarCheck className="size-12" />} title="No bookings yet" description="Your appointments, lab tests, orders and stays will appear here." />
    </div>
  );
}
