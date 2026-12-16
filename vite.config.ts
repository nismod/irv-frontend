/// <reference types="vitest" />

import { fileURLToPath, URL } from 'node:url';

import mdx from '@mdx-js/rollup';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vite';
import { qrcode } from 'vite-plugin-qrcode';
import svgrPlugin from 'vite-plugin-svgr';

/**
 * To set up a development proxy, create and edit the file dev-proxy/proxy-table.ts
 * You can copy and rename one of the included examples.
 * See https://vitejs.dev/config/server-options.html#server-proxy for syntax
 */
const proxyTable = await import('./dev-proxy/proxy-table.ts').catch((err) => {
  console.error(err);
  console.log('Fallback to empty proxy table');
  return { devProxy: {} };
});
const devProxy = proxyTable.devProxy;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    // Articles use `.mdx`. Methodology docs are plain `.md` loaded with `?raw`
    // for react-markdown — do not compile those as MDX.
    {
      enforce: 'pre',
      ...mdx({ include: /\.mdx$/ }),
    },
    react(),
    // Processes island CSS (`jadapt.css`) when something imports it.
    tailwindcss(),
    svgrPlugin(),
    qrcode({
      filter: (url) => url.startsWith('http://192'),
    }),
    visualizer({
      template: 'treemap', // or sunburst
      open: true,
      gzipSize: true,
      brotliSize: true,
      filename: 'bundle-analyse.html',
    }),
  ],
  resolve: {
    tsconfigPaths: true,
    alias: {
      // Island libs resolve before the catch-all `@` → `src` mapping.
      '@/lib/mukhda': fileURLToPath(new URL('./src/lib/jadapt/mukhda', import.meta.url)),
      '@/lib/playfair': fileURLToPath(new URL('./src/lib/jadapt/playfair', import.meta.url)),
      '@/lib/portolano': fileURLToPath(new URL('./src/lib/jadapt/portolano', import.meta.url)),
      '@/lib/pawehe': fileURLToPath(new URL('./src/lib/jadapt/pawehe', import.meta.url)),
      '@/lib/jadapt': fileURLToPath(new URL('./src/lib/jadapt', import.meta.url)),
      '@/.storybook': fileURLToPath(new URL('./.storybook', import.meta.url)),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'build',
  },
  server: {
    proxy: devProxy,
    host: '0.0.0.0', // listen on all network interfaces
  },
});
