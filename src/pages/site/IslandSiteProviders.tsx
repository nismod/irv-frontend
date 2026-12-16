import type { ReactNode } from 'react';

import { SiteLayout } from '@/lib/mukhda/components/bespoke/site/SiteLayout';
import { ThemeProvider } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';

import { SiteWordmark } from '@/pages/site/SiteWordmark';
import { useIslandNavLinks } from '@/pages/site/useIslandNavLinks';

import '@/lib/jadapt/jadapt.css';
import '@/pages/site/legacyImgHeight.css';

type IslandSiteProvidersProps = {
  children: ReactNode;
};

/**
 * App-wide mukhda site chrome (nav + theme). Mounted once from
 * {@link AppChromeLayout}. Nav from `useIslandNavLinks` (Metrics drawer hrefs
 * keep `:iso3`).
 *
 * Theme is forced light (`persist={false}`) until dark ships for the rest of
 * the app. Restore with `persist` (default) + `themeToggle={<ThemeModeToggle />}`
 * from `ThemeModeToggle.tsx` (keep that file).
 */
export function IslandSiteProviders({ children }: IslandSiteProvidersProps) {
  const navLinks = useIslandNavLinks();

  return (
    <ThemeProvider defaultTheme="light" persist={false}>
      <SiteLayout navLinks={navLinks} brand={<SiteWordmark />} brandHref="/">
        {children}
      </SiteLayout>
    </ThemeProvider>
  );
}
