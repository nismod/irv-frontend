import { SiteFooter } from '@/lib/mukhda/components/bespoke/site/footer/SiteFooter';

import {
  SITE_FOOTER_COLUMNS,
  SITE_FOOTER_SPONSORS,
  SiteFooterLegal,
} from '@/pages/site/siteFooter';

/**
 * Shared document-scroll footer (columns + sponsors + legal).
 * Mount on document routes only — not `/view/*` or `/national/*` stage shells.
 */
export function DocumentSiteFooter() {
  return (
    <SiteFooter
      columns={SITE_FOOTER_COLUMNS}
      sponsors={SITE_FOOTER_SPONSORS}
      legal={<SiteFooterLegal />}
    />
  );
}
