import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    // The preview is served from a per-session *.e2b.app hostname.
    allowedHosts: ['.e2b.app']
  }
});
