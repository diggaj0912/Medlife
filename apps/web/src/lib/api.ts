import { createApiClient } from '@medibyte/api-client';

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';

/** Shared API client for the browser. Auth token wiring arrives with Phase 1. */
export const api = createApiClient({
  baseUrl: API_URL,
  getLanguage: () => (typeof document !== 'undefined' ? document.documentElement.lang : 'en'),
});
