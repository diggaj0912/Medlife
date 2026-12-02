import { useQuery } from '@tanstack/react-query';
import { unwrap } from '@medibyte/api-client';
import { Card, Skeleton, StatusBadge, Text } from '@medibyte/ui/native';
import { View } from 'react-native';
import { api } from '@/lib/api';

/** Phase 0 wiring check: typed client → API → Postgres (languages come from a Flyway migration). */
export function ApiStatus() {
  const meta = useQuery({ queryKey: ['meta'], queryFn: () => unwrap(api.GET('/api/v1/meta')) });

  if (meta.isPending) return <Skeleton style={{ height: 56 }} />;

  return (
    <Card>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <Text variant="caption" tone="muted" style={{ flex: 1 }}>
          {meta.isError
            ? 'API unreachable. Set EXPO_PUBLIC_API_URL and run pnpm stack:up.'
            : `API v${meta.data.apiVersion} · ${meta.data.languages.length} languages · ${meta.data.otpLength}-digit OTP`}
        </Text>
        <StatusBadge tone={meta.isError ? 'danger' : 'success'} label={meta.isError ? 'Offline' : 'Connected'} />
      </View>
    </Card>
  );
}
