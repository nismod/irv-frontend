import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

/** Mukhda Base UI subpath entries — prebundle so Storybook Vite resolves them. */
const baseUiOptimizeDeps = [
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
] as const;

/**
 * Storybook for UI libraries under `src/lib/jadapt`.
 * Stories live next to those components (*.stories.ts / *.stories.tsx).
 */
const config: StorybookConfig = {
  stories: [
    {
      directory: '../src/lib/jadapt',
      files: '**/*.stories.@(ts|tsx)',
      titlePrefix: 'jadapt',
    },
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  // Serve `public/` so island CSS can load `/fonts/Inter*.woff2`.
  staticDirs: ['../public'],
  async viteFinal(viteConfig) {
    return mergeConfig(viteConfig, {
      optimizeDeps: {
        include: [...baseUiOptimizeDeps],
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
