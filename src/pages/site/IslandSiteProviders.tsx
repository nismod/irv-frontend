import { useEffect, type ReactNode } from 'react';

import { SiteLayout } from '@/lib/mukhda/components/bespoke/site/SiteLayout';
import { ThemeModeToggle } from '@/lib/mukhda/components/bespoke/site/theme/ThemeModeToggle';
import { ThemeProvider } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';

import { clearDocumentTheme } from '@/pages/site/clearDocumentTheme';
import { islandNavLinks } from '@/pages/site/islandNavLinks';
import { SiteWordmark } from '@/pages/site/SiteWordmark';

import '@/lib/jadapt/jadapt.css';

type IslandSiteProvidersProps = {
  children: ReactNode;
};

/**
 * Shared mukhda site chrome for island routes (`/national`, `/docs`).
 * Clears document theme classes on unmount so MUI routes stay clean.
 */
export function IslandSiteProviders({ children }: IslandSiteProvidersProps) {
  useEffect(() => () => clearDocumentTheme(), []);

  return (
    <ThemeProvider defaultTheme="light" storageKey="gri-theme">
      <SiteLayout
        navLinks={islandNavLinks}
        brand={<SiteWordmark />}
        brandHref="/"
        themeToggle={<ThemeModeToggle />}
      >
        {children}
      </SiteLayout>
    </ThemeProvider>
  );
}
