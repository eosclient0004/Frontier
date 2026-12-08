import { defineConfig } from 'vite';

// The app is served through a proxy at https://<port>-<sandbox>.e2b.app, so the
// WebSocket host the browser sees is NOT localhost:5173. Vite's HMR client
// defaults to localhost:5173 and then fails with ERR_CONNECTION_REFUSED /
// ERR_CONNECTION_TIMED_OUT, which is harmless for rendering but spams the
// console. `hmr.clientPort: 443` + protocol 'wss' makes the client reuse the
// page's own host header over TLS, which is what the proxy terminates.
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    hmr: {
      clientPort: 443,
      protocol: 'wss',
    },
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 2000,
  },
});
