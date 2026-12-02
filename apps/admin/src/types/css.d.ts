// Lets `tsc --noEmit` resolve global CSS imports before Next generates next-env.d.ts.
declare module '*.css';
