import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Use VITE_BASE_PATH when deploying to GitHub Pages (e.g., '/your-repo').
// In dev, default to '/'.
export default defineConfig(({ mode }) => {
  // Only load envs that start with VITE_ (recommended).
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const base = env.VITE_BASE_PATH || '/';

  return {
    plugins: [react()],
    base,
  };
});
