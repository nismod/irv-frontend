import { useEffect, type ReactNode } from 'react';

import { SiteLayout } from '@/lib/mukhda/components/bespoke/site/SiteLayout';
import { ThemeModeToggle } from '@/lib/mukhda/components/bespoke/site/theme/ThemeModeToggle';
import { ThemeProvider } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';
import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';

import { clearDocumentTheme } from './clearDocumentTheme';
import { nationalNavLinks } from './nationalNavLinks';
import { SiteWordmark } from './SiteWordmark';

import '@/lib/jadapt/jadapt.css';

type NationalProvidersProps = {
  children: ReactNode;
};

/**
 * Site chrome for National routes. Clears document theme classes on unmount so
 * legacy shell routes are not left under `html.dark`.
 */
export function NationalProviders({ children }: NationalProvidersProps) {
  useEffect(() => () => clearDocumentTheme(), []);

  return (
    <ThemeProvider defaultTheme="light" storageKey="gri-theme">
      <PaweheProvider>
        <SiteLayout
          navLinks={nationalNavLinks}
          brand={<SiteWordmark />}
          brandHref="/"
          themeToggle={<ThemeModeToggle />}
        >
          {children}
        </SiteLayout>
      </PaweheProvider>
    </ThemeProvider>
  );
}
