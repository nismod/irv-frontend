import { Download } from 'lucide-react';
import { useParams } from 'react-router-dom';

import { LinkRow } from '@/lib/mukhda/components/bespoke/link/LinkRow';
import { TextLink } from '@/lib/mukhda/components/bespoke/link/TextLink';

import {
  LAYER_RESOURCE_DOWNLOAD_LABEL,
  LAYER_RESOURCE_MAP_LABEL,
} from '@/pages/national/layerResourceCopy';
import { useNationalAdminLevel } from '@/pages/national/nationalAdminLevel';
import { parseNationalIso3 } from '@/pages/national/nationalIso3';
import type { NationalLayerId } from '@/pages/national/nationalLayers';
import { nationalMetricsDownloadHref } from '@/pages/national/nationalMetricsDownload';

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
 * Resource row for a national layer: optional Map, then Download.
 * Documentation links wait until IRV has methodology pages.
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
    </LinkRow>
  );
}
