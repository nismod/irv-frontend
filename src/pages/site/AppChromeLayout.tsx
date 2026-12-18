import { Outlet } from 'react-router-dom';

import { SiteLayout } from '@/lib/mukhda/components/bespoke/site/SiteLayout';
import { ThemeProvider } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';

import { SiteWordmark } from '@/pages/site/SiteWordmark';
import { useSiteNavLinks } from '@/pages/site/useSiteNavLinks';

import '@/lib/jadapt/jadapt.css';
import '@/pages/site/legacyImgHeight.css';

/**
 * Pathless parent: one mukhda site shell for Root, National, and Docs routes.
 * Must sit under the router so nav links can read location. Nav from
 * `useSiteNavLinks` (Metrics drawer hrefs keep `:iso3`).
 *
 * Theme is forced light (`persist={false}`) until dark ships for the rest of
 * the app. Restore with `persist` (default) + `themeToggle={<ThemeModeToggle />}`
 * from `ThemeModeToggle.tsx` (keep that file).
 */
export function AppChromeLayout() {
  const navLinks = useSiteNavLinks();

  return (
    <ThemeProvider defaultTheme="light" persist={false}>
      <SiteLayout navLinks={navLinks} brand={<SiteWordmark />} brandHref="/">
        <Outlet />
      </SiteLayout>
    </ThemeProvider>
  );
}
