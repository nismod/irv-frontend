import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

/**
 * Storybook Vite does not use `vite.config.ts` `server.proxy`.
 * These entries are Storybook-only and intentionally separate from the
 * product `dev-proxy/proxy-table.ts` (blank Storybook beats a broken app).
 * Island demos keep same-origin `/api/tiles`, `/api/colormap`, `/vector/data`.
 */
const STORYBOOK_UPSTREAM_ORIGIN = 'https://global.infrastructureresilience.org';

/**
 * Prebundle packages that Storybook Vite otherwise resolves inconsistently
 * (Base UI subpaths; visx for playfair; deck/maplibre for portolano).
 */
const storybookOptimizeDeps = [
  '@base-ui/react/accordion',
  '@base-ui/react/button',
  '@base-ui/react/checkbox',
  '@base-ui/react/dialog',
  '@base-ui/react/input',
  '@base-ui/react/merge-props',
  '@base-ui/react/navigation-menu',
  '@base-ui/react/popover',
  '@base-ui/react/scroll-area',
  '@base-ui/react/select',
  '@base-ui/react/separator',
  '@base-ui/react/slider',
  '@base-ui/react/tabs',
  '@base-ui/react/tooltip',
  '@base-ui/react/use-render',
  '@visx/axis',
  '@visx/brush',
  '@visx/curve',
  '@visx/event',
  '@visx/group',
  '@visx/responsive',
  '@visx/scale',
  '@visx/shape',
  '@visx/voronoi',
  '@visx/xychart',
  '@deck.gl/core',
  '@deck.gl/extensions',
  '@deck.gl/geo-layers',
  '@deck.gl/layers',
  '@deck.gl/maplibre',
  'maplibre-gl',
] as const;

/**
 * Storybook for UI libraries under `src/lib/jadapt`.
 * One entry per lib so the sidebar splits mukhda / playfair / portolano / pawehe.
 */
const config: StorybookConfig = {
  stories: [
    {
      directory: '../src/lib/jadapt/mukhda',
      files: '**/*.stories.@(ts|tsx)',
      titlePrefix: 'mukhda',
    },
    {
      directory: '../src/lib/jadapt/playfair',
      files: '**/*.stories.@(ts|tsx)',
      titlePrefix: 'playfair',
    },
    {
      directory: '../src/lib/jadapt/portolano',
      files: '**/*.stories.@(ts|tsx)',
      titlePrefix: 'portolano',
    },
    {
      directory: '../src/lib/jadapt/pawehe',
      files: '**/*.stories.@(ts|tsx)',
      titlePrefix: 'pawehe',
    },
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  // Serve `public/` so island CSS can load `/fonts/Inter*.woff2`.
  staticDirs: ['../public'],
  async viteFinal(viteConfig) {
    return mergeConfig(viteConfig, {
      optimizeDeps: {
        include: [...storybookOptimizeDeps],
      },
      server: {
        proxy: {
          '/api/tiles': {
            target: STORYBOOK_UPSTREAM_ORIGIN,
            changeOrigin: true,
          },
          '/api/colormap': {
            target: STORYBOOK_UPSTREAM_ORIGIN,
            changeOrigin: true,
          },
          '/vector/data': {
            target: STORYBOOK_UPSTREAM_ORIGIN,
            changeOrigin: true,
          },
        },
      },
    });
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
    },
  },
};

export default config;
