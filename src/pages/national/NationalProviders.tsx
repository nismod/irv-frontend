import type { ReactNode } from 'react';

import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';

import { IslandSiteProviders } from '@/pages/site/IslandSiteProviders';

type NationalProvidersProps = {
  children: ReactNode;
};

/**
 * National route chrome: shared island site shell plus Pawehe session for the
 * stage. Docs omit Pawehe and use {@link IslandSiteProviders} alone.
 */
export function NationalProviders({ children }: NationalProvidersProps) {
  return (
    <IslandSiteProviders>
      <PaweheProvider>{children}</PaweheProvider>
    </IslandSiteProviders>
  );
}
