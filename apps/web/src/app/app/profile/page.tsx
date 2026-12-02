import { UserRound } from 'lucide-react';
import { EmptyState } from '@medibyte/ui/web';

export const metadata = { title: 'Profile' };

// Phase 0 shell. Built in a later phase (see README "Roadmap").
export default function Page() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="py-2 text-2xl font-bold text-text">Profile</h1>
      <EmptyState icon={<UserRound className="size-12" />} title="Sign in to see your profile" description="Manage family members, records and preferences." />
    </div>
  );
}
