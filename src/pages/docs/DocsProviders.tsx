import type { ReactNode } from 'react';

import { SiteFooter } from '@/lib/mukhda/components/bespoke/site/footer/SiteFooter';

import { DOCS_FOOTER_COLUMNS, DocsFooterLegal } from '@/pages/docs/docsFooter';
import { IslandSiteProviders } from '@/pages/site/IslandSiteProviders';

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
        <SiteFooter columns={DOCS_FOOTER_COLUMNS} legal={<DocsFooterLegal />} />
      </div>
    </IslandSiteProviders>
  );
}
