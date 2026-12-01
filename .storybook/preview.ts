import type { Preview } from '@storybook/react-vite';

/**
 * Shared Storybook preview for `src/lib/jadapt`.
 * Keep app/MUI providers and global app CSS out of this file so product routes
 * and Storybook stay independent.
 */
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
