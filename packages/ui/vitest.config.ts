import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    pool: 'threads',
    // Serial files: parallel worker start-up times out on slow (OneDrive/AV-scanned) Windows disks.
    fileParallelism: false,
    testTimeout: 15_000,
    setupFiles: ['./vitest.setup.ts'],
    // Native components are covered by the mobile app's Jest suite (needs the RN preset).
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['src/native/**'],
  },
});
