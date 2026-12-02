import { ShieldPlus } from 'lucide-react';
import { EmptyState } from '@medibyte/ui/web';

export const metadata = { title: 'Insurance & Schemes' };

// Phase 0 shell. Built in a later phase (see README "Roadmap").
export default function Page() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="py-2 text-2xl font-bold text-text">Insurance & Schemes</h1>
      <EmptyState icon={<ShieldPlus className="size-12" />} title="Add your health insurance" description="Use cashless treatment and check coverage before you book." />
    </div>
  );
}
