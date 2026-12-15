import { useEffect, type ReactNode } from 'react';

import { SiteLayout } from '@/lib/mukhda/components/bespoke/site/SiteLayout';
import { ThemeModeToggle } from '@/lib/mukhda/components/bespoke/site/theme/ThemeModeToggle';
import { ThemeProvider } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';

import { clearDocumentTheme } from '@/pages/site/clearDocumentTheme';
import { SiteWordmark } from '@/pages/site/SiteWordmark';
import { useIslandNavLinks } from '@/pages/site/useIslandNavLinks';

import '@/lib/jadapt/jadapt.css';

type IslandSiteProvidersProps = {
  children: ReactNode;
};

/**
 * Shared mukhda site chrome for island routes (`/national`, `/docs`).
 * Nav from `useIslandNavLinks` (Metrics drawer hrefs keep `:iso3`). Clears
 * document theme on unmount so MUI routes stay clean (legacy `Nav.tsx`
 * unchanged until chrome unify).
 */
export function IslandSiteProviders({ children }: IslandSiteProvidersProps) {
  useEffect(() => () => clearDocumentTheme(), []);
  const navLinks = useIslandNavLinks();

  return (
    <ThemeProvider defaultTheme="light" storageKey="gri-theme">
      <SiteLayout
        navLinks={navLinks}
        brand={<SiteWordmark />}
        brandHref="/"
        themeToggle={<ThemeModeToggle />}
      >
        {children}
      </SiteLayout>
    </ThemeProvider>
  );
}
