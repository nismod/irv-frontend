import type { Preview } from '@storybook/react-vite';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';

import '@/lib/jadapt/jadapt.css';

import {
  ThemeProvider,
  type Theme,
} from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

function storyPathname(context: { args: unknown; parameters: unknown }): string {
  const fromArgs = (context.args as { pathname?: string } | undefined)?.pathname;
  const fromParams = (context.parameters as { pathname?: string } | undefined)?.pathname;
  return fromArgs ?? fromParams ?? '/';
}

/**
 * Storybook-only react-query client for island stories that call `useQuery`
 * (e.g. portolano terracotta colormaps). Does not replace the app QueryClient.
 */
function StorybookQueryClient({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: false } },
      }),
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

/**
 * Shared Storybook preview for UI libraries under `src/lib/jadapt`.
 *
 * Theme toolbar (`siteTheme`) remounts an in-memory ThemeProvider so light/dark
 * applies across stories without fighting localStorage. MemoryRouter is keyed by
 * story pathname for AppLink / useLocation chrome. StorybookQueryClient covers
 * island stories that call `useQuery` (portolano terracotta). Non-fullscreen
 * stories get padded canvas chrome so semantic background/foreground show the
 * active theme. `docs.autodocs: 'tag'` builds Docs for `tags: ['autodocs']`;
 * `a11y.test: 'todo'` runs the a11y addon without failing the suite yet.
 */
const preview: Preview = {
  globalTypes: {
    siteTheme: {
      description: 'Site color scheme for stories',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    siteTheme: 'light',
  },
  parameters: {
    docs: {
      autodocs: 'tag',
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
  decorators: [
    (Story, context) => {
      const theme: Theme = context.globals.siteTheme === 'dark' ? 'dark' : 'light';
      const isFullscreen = context.parameters.layout === 'fullscreen';
      const pathname = storyPathname(context);

      return (
        <ThemeProvider key={theme} defaultTheme={theme} persist={false}>
          <StorybookQueryClient>
            <div className={cn('bg-background text-foreground', !isFullscreen && 'p-6')}>
              <MemoryRouter key={pathname} initialEntries={[pathname]}>
                <Story />
              </MemoryRouter>
            </div>
          </StorybookQueryClient>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
