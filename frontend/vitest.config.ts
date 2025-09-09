import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,                           // enables global it/test/describe
    setupFiles: './src/tests/setup.ts',      // add RTL matchers
    include: ['src/tests/**/*.test.{ts,tsx}']
  }
});
