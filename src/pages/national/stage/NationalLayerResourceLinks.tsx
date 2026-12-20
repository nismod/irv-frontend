import { Download } from 'lucide-react';
import { useParams } from 'react-router-dom';

import { LinkRow } from '@/lib/mukhda/components/bespoke/link/LinkRow';
import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';

import { docPageHref } from '@/pages/docs/docCatalogue';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { parseNationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { NationalLayerId } from '@/pages/national/catalogue/nationalLayers';
import {
  LAYER_RESOURCE_DOCUMENTATION_LABEL,
  LAYER_RESOURCE_DOWNLOAD_LABEL,
  LAYER_RESOURCE_MAP_LABEL,
} from '@/pages/national/stage/layerResourceCopy';
import { nationalMetricsDownloadHref } from '@/pages/national/stage/nationalMetricsDownload';

type NationalLayerResourceLinksProps = {
  /** Layer card this row belongs to. Indirect impacts has no methodology page. */
  layerId: Exclude<NationalLayerId, 'indirect-impacts'>;
  /**
   * When set, prepends a same-tab Map link that opens the overlay for this
   * layer (drawer + layers). Overview layer intros pass this; cards omit it.
   */
  mapHref?: string;
};

/**
 * Resource row for a national layer: optional Map, then Download and
 * Documentation. Download is the published metrics CSV for the path country
 * (`/national/[iso3]`) and the map admin level. Documentation opens that
 * layer’s methodology page in a new tab.
 */
export function NationalLayerResourceLinks({ layerId, mapHref }: NationalLayerResourceLinksProps) {
  const { iso3: rawIso3 } = useParams();
  const iso3 = parseNationalIso3(typeof rawIso3 === 'string' ? rawIso3 : undefined);
  const { adminLevel } = useNationalAdminLevel();

  return (
    <LinkRow>
      {mapHref != null && mapHref !== '' ? (
        <TextLink href={mapHref}>{LAYER_RESOURCE_MAP_LABEL}</TextLink>
      ) : null}
      {iso3 != null ? (
        <TextLink
          href={nationalMetricsDownloadHref(layerId, iso3, adminLevel)}
          variant="external"
          icon={Download}
        >
          {LAYER_RESOURCE_DOWNLOAD_LABEL}
        </TextLink>
      ) : (
        <TextLink icon={Download} disabled>
          {LAYER_RESOURCE_DOWNLOAD_LABEL}
        </TextLink>
      )}
      <TextLink href={docPageHref(layerId)} openInNewTab>
        {LAYER_RESOURCE_DOCUMENTATION_LABEL}
      </TextLink>
    </LinkRow>
  );
}
