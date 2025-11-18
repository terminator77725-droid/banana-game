import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Banana Game',
        short_name: 'Banana',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#6d00ff',
        icons: [
          {
            src: '/assets/icons/192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/assets/icons/512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico,json}'],
      },
      srcDir: 'public',
      filename: 'sw.js',
      strategies: 'injectManifest',
    }),
  ],
});
