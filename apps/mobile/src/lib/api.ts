import { QueryClient } from '@tanstack/react-query';
import { createApiClient } from '@medibyte/api-client';
import { i18n } from './i18n';

export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080';

export const api = createApiClient({
  baseUrl: API_URL,
  getLanguage: () => i18n.language,
  // Token store (expo-secure-store) is added with Phase 1 auth.
});

export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});
