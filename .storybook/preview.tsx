import type { Preview } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

import { ThemeProvider } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';

function storyPathname(context: { args: unknown; parameters: unknown }): string {
  const fromArgs = (context.args as { pathname?: string } | undefined)?.pathname;
  const fromParams = (context.parameters as { pathname?: string } | undefined)?.pathname;
  return fromArgs ?? fromParams ?? '/';
}

/**
 * Shared Storybook preview for UI libraries under `src/lib/jadapt`.
 * One MemoryRouter (keyed by story pathname) and an in-memory theme for site chrome.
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
  decorators: [
    (Story, context) => {
      const pathname = storyPathname(context);
      return (
        <ThemeProvider persist={false}>
          <MemoryRouter key={pathname} initialEntries={[pathname]}>
            <Story />
          </MemoryRouter>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
