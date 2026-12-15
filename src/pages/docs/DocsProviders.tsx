import type { ReactNode } from 'react';

import { SiteFooter } from '@/lib/mukhda/components/bespoke/site/footer/SiteFooter';

import { IslandSiteProviders } from '@/pages/site/IslandSiteProviders';
import {
  SITE_FOOTER_COLUMNS,
  SITE_FOOTER_SPONSORS,
  SiteFooterLegal,
} from '@/pages/site/siteFooter';

type DocsProvidersProps = {
  children: ReactNode;
};

/**
 * Docs island chrome: shared site shell plus document-scroll footer.
 * Omits Pawehe — docs is not a stage surface.
 */
export function DocsProviders({ children }: DocsProvidersProps) {
  return (
    <IslandSiteProviders>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        <SiteFooter
          columns={SITE_FOOTER_COLUMNS}
          sponsors={SITE_FOOTER_SPONSORS}
          legal={<SiteFooterLegal />}
        />
      </div>
    </IslandSiteProviders>
  );
}
