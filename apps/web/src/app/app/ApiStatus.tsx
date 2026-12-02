'use client';

import { useQuery } from '@tanstack/react-query';
import { unwrap } from '@medibyte/api-client';
import { Skeleton, StatusBadge } from '@medibyte/ui/web';
import { api } from '@/lib/api';

/** Phase 0 wiring check: calls the typed client end-to-end and shows the API's bootstrap config. */
export function ApiStatus() {
  const meta = useQuery({
    queryKey: ['meta'],
    queryFn: () => unwrap(api.GET('/api/v1/meta')),
  });

  if (meta.isPending) return <Skeleton className="h-14" />;

  if (meta.isError) {
    return (
      <div role="alert" className="flex items-center justify-between rounded-card bg-card p-4 shadow-card">
        <span className="text-sm text-text-muted">API unreachable. Start it with `pnpm stack:up`.</span>
        <StatusBadge tone="danger">Offline</StatusBadge>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between rounded-card bg-card p-4 shadow-card">
      <span className="text-sm text-text-muted">
        API v{meta.data.apiVersion} · {meta.data.languages.length} languages · {meta.data.otpLength}-digit OTP
      </span>
      <StatusBadge tone="success">Connected</StatusBadge>
    </div>
  );
}
