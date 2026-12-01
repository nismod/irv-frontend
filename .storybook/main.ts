import type { StorybookConfig } from '@storybook/react-vite';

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
